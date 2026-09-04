use std::path::{Path, PathBuf};
use walkdir::WalkDir;

/// Finds all XML and BSL files in a given root directory.
pub fn scan_configuration_directory<P: AsRef<Path>>(root: P) -> Vec<PathBuf> {
    let root = root.as_ref();
    if !root.exists() {
        return Vec::new();
    }

    WalkDir::new(root)
        .into_iter()
        .filter_map(std::result::Result::ok)
        .filter(|e| {
            if let Some(ext) = e.path().extension() {
                ext.eq_ignore_ascii_case("xml")
                    || ext.eq_ignore_ascii_case("mdo")
                    || ext.eq_ignore_ascii_case("bsl")
            } else {
                false
            }
        })
        .map(|e| e.into_path())
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::tempdir;

    #[test]
    fn test_scan_configuration_directory() {
        let dir = tempdir().expect("Failed to create tempdir");
        let xml_file = dir.path().join("Configuration.xml");
        let bsl_file = dir.path().join("Module.bsl");
        let txt_file = dir.path().join("ignored.txt");

        std::fs::write(&xml_file, "<Configuration/>").unwrap();
        std::fs::write(&bsl_file, "Procedure Test() EndProcedure").unwrap();
        std::fs::write(&txt_file, "ignored").unwrap();

        let files = scan_configuration_directory(dir.path());
        assert_eq!(files.len(), 2);
        assert!(files.contains(&xml_file));
        assert!(files.contains(&bsl_file));
        assert!(!files.contains(&txt_file));
    }
}
