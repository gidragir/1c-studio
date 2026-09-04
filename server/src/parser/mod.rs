use quick_xml::events::Event;
use quick_xml::reader::Reader;
use std::io::BufRead;

#[derive(Debug)]
pub enum ParserError {
    Xml(String),
    Io(String),
    InvalidFormat(String),
}

impl std::fmt::Display for ParserError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::Xml(e) => write!(f, "XML error: {e}"),
            Self::Io(e) => write!(f, "IO error: {e}"),
            Self::InvalidFormat(e) => write!(f, "Invalid format: {e}"),
        }
    }
}

impl std::error::Error for ParserError {}

/// Strips UTF-8 BOM if present.
pub fn strip_bom(bytes: &[u8]) -> &[u8] {
    if bytes.starts_with(b"\xEF\xBB\xBF") {
        &bytes[3..]
    } else {
        bytes
    }
}

/// Parses basic metadata info from Configuration.xml
#[derive(Debug, Default, PartialEq, Eq)]
pub struct ParsedConfigurationInfo {
    pub name: String,
    pub synonym: String,
    pub version: String,
    pub compatibility_mode: String,
}

pub fn parse_configuration_xml<R: BufRead>(
    reader: R,
) -> Result<ParsedConfigurationInfo, ParserError> {
    let mut xml_reader = Reader::from_reader(reader);
    xml_reader.config_mut().trim_text(true);

    let mut info = ParsedConfigurationInfo::default();
    let mut buf = Vec::new();
    let mut tag_stack: Vec<String> = Vec::new();
    let mut current_tag = String::new();

    loop {
        match xml_reader.read_event_into(&mut buf) {
            Ok(Event::Start(ref e)) => {
                let name = String::from_utf8_lossy(e.local_name().as_ref()).to_string();
                current_tag = name.clone();
                tag_stack.push(name);
            }
            Ok(Event::Text(ref e)) => {
                let text = match e.unescape() {
                    Ok(cow) => cow.to_string(),
                    Err(err) => return Err(ParserError::Xml(err.to_string())),
                };
                match current_tag.as_str() {
                    "Name" if info.name.is_empty() => info.name = text,
                    "Synonym" if info.synonym.is_empty() => info.synonym = text,
                    "Version" if info.version.is_empty() => info.version = text,
                    "CompatibilityMode" if info.compatibility_mode.is_empty() => {
                        info.compatibility_mode = text
                    }
                    _ => {}
                }
            }
            Ok(Event::End(ref e)) => {
                let name = String::from_utf8_lossy(e.local_name().as_ref()).to_string();
                if let Some(opened) = tag_stack.pop() {
                    if opened != name {
                        return Err(ParserError::InvalidFormat(format!(
                            "Mismatched end tag: expected {opened}, found {name}"
                        )));
                    }
                } else {
                    return Err(ParserError::InvalidFormat(format!(
                        "Unexpected end tag: {name}"
                    )));
                }
                current_tag.clear();
            }
            Ok(Event::Eof) => {
                if !tag_stack.is_empty() {
                    return Err(ParserError::InvalidFormat(format!(
                        "Unclosed tags at EOF: {:?}",
                        tag_stack
                    )));
                }
                break;
            }
            Err(e) => return Err(ParserError::Xml(e.to_string())),
            _ => {}
        }
        buf.clear();
    }

    if info.name.is_empty() {
        return Err(ParserError::InvalidFormat(
            "Configuration name not found in XML".to_string(),
        ));
    }

    Ok(info)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_strip_bom() {
        let with_bom = b"\xEF\xBB\xBF<root/>";
        let without_bom = b"<root/>";
        assert_eq!(strip_bom(with_bom), b"<root/>");
        assert_eq!(strip_bom(without_bom), b"<root/>");
    }

    #[test]
    fn test_parse_configuration_xml() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8"?>
<MetaDataObject xmlns="http://v8.1c.ru/8.3/MDClasses">
    <Configuration uuid="abc-123">
        <Properties>
            <Name>УправлениеПредприятием</Name>
            <Synonym>ERP Управление предприятием</Synonym>
            <Version>2.5.12.1</Version>
            <CompatibilityMode>Version8_3_24</CompatibilityMode>
        </Properties>
    </Configuration>
</MetaDataObject>"#;

        let info = parse_configuration_xml(xml.as_bytes()).expect("Failed to parse valid XML");
        assert_eq!(info.name, "УправлениеПредприятием");
        assert_eq!(info.synonym, "ERP Управление предприятием");
        assert_eq!(info.version, "2.5.12.1");
        assert_eq!(info.compatibility_mode, "Version8_3_24");
    }

    #[test]
    fn test_parse_invalid_xml_returns_error() {
        let invalid_xml = "<MetaDataObject><Configuration><unclosed>";
        let result = parse_configuration_xml(invalid_xml.as_bytes());
        assert!(result.is_err());
    }
}
