use crate::model::MetadataItem;
use std::collections::HashMap;

/// In-memory index of metadata objects for instant lookup and fuzzy search.
#[derive(Debug, Default)]
pub struct MetadataIndex {
    items_by_name: HashMap<String, MetadataItem>,
}

impl MetadataIndex {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn insert(&mut self, item: MetadataItem) {
        self.items_by_name.insert(item.name.to_lowercase(), item);
    }

    pub fn find_by_name(&self, name: &str) -> Option<&MetadataItem> {
        self.items_by_name.get(&name.to_lowercase())
    }

    pub fn search(&self, query: &str) -> Vec<&MetadataItem> {
        let q = query.to_lowercase();
        self.items_by_name
            .iter()
            .filter(|(name, _)| name.contains(&q))
            .map(|(_, item)| item)
            .collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_metadata_index_search() {
        let mut index = MetadataIndex::new();
        index.insert(MetadataItem {
            uuid: "1".to_string(),
            name: "СправочникНоменклатура".to_string(),
            synonym: "Номенклатура".to_string(),
            file_path: "Catalogs/Номенклатура.xml".to_string(),
            module_paths: vec![],
            children: vec![],
        });

        assert!(index.find_by_name("справочникноменклатура").is_some());
        assert!(index.find_by_name("СПРАВОЧНИКНОМЕНКЛАТУРА").is_some());
        assert_eq!(index.search("номенкл").len(), 1);
        assert_eq!(index.search("несуществующий").len(), 0);
    }
}
