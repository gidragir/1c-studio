import type { ConfigurationMetadataTree, MetadataItem } from '../protocol/metadata';

export interface TreeItemModel {
  id?: string;
  label: string;
  description?: string;
  collapsibleState?: number; // 0 = None, 1 = Collapsed, 2 = Expanded
  itemType: 'section' | 'item' | 'property';
  data?: unknown;
}

export class MetadataTreeProvider {
  private tree: ConfigurationMetadataTree | null = null;

  public setMetadataTree(tree: ConfigurationMetadataTree): void {
    this.tree = tree;
  }

  public getTreeItem(element: TreeItemModel): TreeItemModel {
    return element;
  }

  public getChildren(element?: TreeItemModel): TreeItemModel[] {
    if (!this.tree) {
      return [];
    }

    if (!element) {
      return [
        {
          label: `Общие модули (${this.tree.commonModules.length})`,
          itemType: 'section',
          data: this.tree.commonModules,
          collapsibleState: 1,
        },
        {
          label: `Справочники (${this.tree.catalogs.length})`,
          itemType: 'section',
          data: this.tree.catalogs,
          collapsibleState: 1,
        },
        {
          label: `Документы (${this.tree.documents.length})`,
          itemType: 'section',
          data: this.tree.documents,
          collapsibleState: 1,
        },
        {
          label: `Регистры сведений (${this.tree.informationRegisters.length})`,
          itemType: 'section',
          data: this.tree.informationRegisters,
          collapsibleState: 1,
        },
        {
          label: `Регистры накопления (${this.tree.accumulationRegisters.length})`,
          itemType: 'section',
          data: this.tree.accumulationRegisters,
          collapsibleState: 1,
        },
      ];
    }

    if (element.itemType === 'section' && Array.isArray(element.data)) {
      return (element.data as MetadataItem[]).map((item) => ({
        id: item.uuid,
        label: item.name,
        description: item.synonym !== item.name ? item.synonym : undefined,
        itemType: 'item',
        data: item,
        collapsibleState: item.children.length > 0 ? 1 : 0,
      }));
    }

    if (
      element.itemType === 'item' &&
      element.data &&
      typeof element.data === 'object' &&
      'children' in element.data
    ) {
      const item = element.data as MetadataItem;
      return item.children.map((prop) => ({
        label: prop.name,
        description: prop.propertyType,
        itemType: 'property',
        data: prop,
        collapsibleState: 0,
      }));
    }

    return [];
  }
}
