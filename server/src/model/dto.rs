use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ConfigurationMetadataTree {
    pub name: String,
    pub synonym: String,
    pub version: String,
    pub compatibility_mode: String,
    pub common_modules: Vec<MetadataItem>,
    pub catalogs: Vec<MetadataItem>,
    pub documents: Vec<MetadataItem>,
    pub information_registers: Vec<MetadataItem>,
    pub accumulation_registers: Vec<MetadataItem>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MetadataItem {
    pub uuid: String,
    pub name: String,
    pub synonym: String,
    pub file_path: String,
    pub module_paths: Vec<ModulePathItem>,
    pub children: Vec<MetadataPropertyItem>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ModulePathItem {
    pub module_type: String, // "ObjectModule", "ManagerModule", "CommonModule", "RecordSetModule"
    pub relative_path: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MetadataPropertyItem {
    pub name: String,
    pub property_type: String, // "Attribute", "TabularSection", "Form", "Command"
}
