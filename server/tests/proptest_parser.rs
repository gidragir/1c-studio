use proptest::prelude::*;
use server::parser::parse_configuration_xml;

proptest! {
    #[test]
    fn test_parser_never_panics_on_random_bytes(data in proptest::collection::vec(any::<u8>(), 0..1024)) {
        // parse_configuration_xml should return Ok or Err, but NEVER panic
        let _ = parse_configuration_xml(data.as_slice());
    }
}
