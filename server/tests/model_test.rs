use server::model::dto::{
    ConfigurationMetadataTree, MetadataItem, MetadataPropertyItem, ModulePathItem,
};

#[test]
fn test_configuration_metadata_tree_serialization() {
    let tree = ConfigurationMetadataTree {
        name: "TestConfig".to_string(),
        synonym: "Тестовая Конфигурация".to_string(),
        version: "1.0.0.0".to_string(),
        compatibility_mode: "Version8_3_24".to_string(),
        common_modules: vec![MetadataItem {
            uuid: "c1-uuid".to_string(),
            name: "ОбщийМодуль1".to_string(),
            synonym: "Общий модуль 1".to_string(),
            file_path: "CommonModules/ОбщийМодуль1.xml".to_string(),
            module_paths: vec![ModulePathItem {
                module_type: "CommonModule".to_string(),
                relative_path: "CommonModules/ОбщийМодуль1/Ext/Module.bsl".to_string(),
            }],
            children: vec![],
        }],
        catalogs: vec![MetadataItem {
            uuid: "cat-uuid".to_string(),
            name: "Номенклатура".to_string(),
            synonym: "Номенклатура".to_string(),
            file_path: "Catalogs/Номенклатура.xml".to_string(),
            module_paths: vec![
                ModulePathItem {
                    module_type: "ObjectModule".to_string(),
                    relative_path: "Catalogs/Номенклатура/Ext/ObjectModule.bsl".to_string(),
                },
                ModulePathItem {
                    module_type: "ManagerModule".to_string(),
                    relative_path: "Catalogs/Номенклатура/Ext/ManagerModule.bsl".to_string(),
                },
            ],
            children: vec![
                MetadataPropertyItem {
                    name: "Артикул".to_string(),
                    property_type: "Attribute".to_string(),
                },
                MetadataPropertyItem {
                    name: "ЕдиницыИзмерения".to_string(),
                    property_type: "TabularSection".to_string(),
                },
            ],
        }],
        documents: vec![],
        information_registers: vec![],
        accumulation_registers: vec![],
    };

    let json = serde_json::to_string(&tree).expect("Failed to serialize to JSON");
    assert!(json.contains("\"compatibilityMode\":\"Version8_3_24\""));
    assert!(json.contains("\"commonModules\":["));
    assert!(json.contains("\"catalogs\":["));

    let deserialized: ConfigurationMetadataTree =
        serde_json::from_str(&json).expect("Failed to deserialize from JSON");
    assert_eq!(deserialized.name, "TestConfig");
    assert_eq!(deserialized.catalogs.len(), 1);
    assert_eq!(deserialized.catalogs[0].children.len(), 2);
}
