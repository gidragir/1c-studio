import { describe, expect, it } from 'vitest';
import type { ConfigurationMetadataTree } from '../protocol/metadata';
import { MetadataTreeProvider } from './MetadataTreeProvider';

describe('MetadataTreeProvider', () => {
  const mockTree: ConfigurationMetadataTree = {
    name: 'БухгалтерияПредприятия',
    synonym: 'Бухгалтерия предприятия',
    version: '3.0.100.1',
    compatibilityMode: 'Version8_3_24',
    commonModules: [
      {
        uuid: 'mod-1',
        name: 'ОбщегоНазначенияКлиент',
        synonym: 'Общего назначения клиент',
        filePath: 'CommonModules/ОбщегоНазначенияКлиент.xml',
        modulePaths: [],
        children: [],
      },
    ],
    catalogs: [
      {
        uuid: 'cat-1',
        name: 'Организации',
        synonym: 'Организации',
        filePath: 'Catalogs/Организации.xml',
        modulePaths: [],
        children: [
          { name: 'ИНН', propertyType: 'Attribute' },
          { name: 'КПП', propertyType: 'Attribute' },
        ],
      },
    ],
    documents: [],
    informationRegisters: [],
    accumulationRegisters: [],
  };

  it('provides root sections when no element is passed', () => {
    const provider = new MetadataTreeProvider();
    provider.setMetadataTree(mockTree);

    const roots = provider.getChildren();
    const labels = roots.map((r) => r.label);

    expect(labels).toContain('Общие модули (1)');
    expect(labels).toContain('Справочники (1)');
    expect(labels).toContain('Документы (0)');
  });

  it('provides items under a root section', () => {
    const provider = new MetadataTreeProvider();
    provider.setMetadataTree(mockTree);

    const roots = provider.getChildren();
    const catalogsSection = roots.find((r) => (r.label as string).startsWith('Справочники'));
    expect(catalogsSection).toBeDefined();

    const catalogItems = provider.getChildren(catalogsSection);
    expect(catalogItems.length).toBe(1);
    expect(catalogItems[0].label).toBe('Организации');
  });
});
