export interface ConfigurationMetadataTree {
  name: string;
  synonym: string;
  version: string;
  compatibilityMode: string;
  commonModules: MetadataItem[];
  catalogs: MetadataItem[];
  documents: MetadataItem[];
  informationRegisters: MetadataItem[];
  accumulationRegisters: MetadataItem[];
}

export interface MetadataItem {
  uuid: string;
  name: string;
  synonym: string;
  filePath: string;
  modulePaths: ModulePathItem[];
  children: MetadataPropertyItem[];
}

export interface ModulePathItem {
  moduleType: 'ObjectModule' | 'ManagerModule' | 'CommonModule' | 'RecordSetModule';
  relativePath: string;
}

export interface MetadataPropertyItem {
  name: string;
  propertyType: 'Attribute' | 'TabularSection' | 'Form' | 'Command';
}
