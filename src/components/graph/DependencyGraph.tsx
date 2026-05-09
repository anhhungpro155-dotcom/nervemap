'use client';

import { useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';

import type { Asset, Person, Vendor, AssetLink, AccessRecord } from '@/lib/types';
import { AssetNode } from './nodes/AssetNode';
import { PersonNode } from './nodes/PersonNode';
import { VendorNode } from './nodes/VendorNode';
import { RiskEdge } from './edges/RiskEdge';

interface DependencyGraphProps {
  assets: Asset[];
  people: Person[];
  vendors: Vendor[];
  assetLinks: AssetLink[];
  accessRecords: AccessRecord[];
  riskedAssetIds: Set<string>;
}

const nodeTypes = {
  asset: AssetNode,
  person: PersonNode,
  vendor: VendorNode,
};

const edgeTypes = {
  risk: RiskEdge,
};

function buildGraph(
  assets: Asset[],
  people: Person[],
  vendors: Vendor[],
  assetLinks: AssetLink[],
  accessRecords: AccessRecord[],
  riskedAssetIds: Set<string>
): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: 'LR', nodesep: 60, ranksep: 100 });

  // Asset nodes
  for (const asset of assets) {
    const hasRisk = riskedAssetIds.has(asset.id);
    const nodeId = `asset-${asset.id}`;
    nodes.push({
      id: nodeId,
      type: 'asset',
      position: { x: 0, y: 0 },
      data: {
        name: asset.name,
        assetType: asset.type,
        criticality: asset.criticality,
        hasRisk,
      },
    });
    g.setNode(nodeId, { width: 180, height: 60 });
  }

  // Person nodes
  for (const person of people) {
    const nodeId = `person-${person.id}`;
    nodes.push({
      id: nodeId,
      type: 'person',
      position: { x: 0, y: 0 },
      data: {
        name: person.name,
        role: person.role,
        status: person.status,
      },
    });
    g.setNode(nodeId, { width: 160, height: 50 });
  }

  // Vendor nodes
  for (const vendor of vendors) {
    const nodeId = `vendor-${vendor.id}`;
    nodes.push({
      id: nodeId,
      type: 'vendor',
      position: { x: 0, y: 0 },
      data: {
        name: vendor.name,
        criticality: vendor.criticality,
      },
    });
    g.setNode(nodeId, { width: 150, height: 50 });
  }

  // Asset link edges
  for (const link of assetLinks) {
    const sourceId = `asset-${link.source_asset_id}`;
    const targetId = `asset-${link.target_asset_id}`;
    const hasRisk = riskedAssetIds.has(link.source_asset_id) || riskedAssetIds.has(link.target_asset_id);

    edges.push({
      id: `link-${link.id}`,
      source: sourceId,
      target: targetId,
      type: 'risk',
      data: { label: link.relation_type, hasRisk },
      animated: hasRisk,
    });
    g.setEdge(sourceId, targetId);
  }

  // Access record edges (person → asset)
  for (const record of accessRecords) {
    const sourceId = `person-${record.person_id}`;
    const targetId = `asset-${record.asset_id}`;
    const isFormer = people.find((p) => p.id === record.person_id)?.status === 'former';

    edges.push({
      id: `access-${record.id}`,
      source: sourceId,
      target: targetId,
      type: 'risk',
      data: { label: record.role, hasRisk: isFormer },
      animated: isFormer,
      style: isFormer ? { stroke: '#ef4444', strokeDasharray: '5,5' } : undefined,
    });
    g.setEdge(sourceId, targetId);
  }

  // Auto-layout with dagre
  dagre.layout(g);

  // Apply positions
  for (const node of nodes) {
    const pos = g.node(node.id);
    if (pos) {
      node.position = { x: pos.x - pos.width / 2, y: pos.y - pos.height / 2 };
    }
  }

  return { nodes, edges };
}

export function DependencyGraph({
  assets,
  people,
  vendors,
  assetLinks,
  accessRecords,
  riskedAssetIds,
}: DependencyGraphProps) {
  const { nodes, edges } = useMemo(
    () => buildGraph(assets, people, vendors, assetLinks, accessRecords, riskedAssetIds),
    [assets, people, vendors, assetLinks, accessRecords, riskedAssetIds]
  );

  return (
    <div className="h-full w-full rounded-xl border border-slate-200 bg-white">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            if (node.type === 'person') return '#3b82f6';
            if (node.type === 'vendor') return '#8b5cf6';
            const data = node.data as { hasRisk?: boolean; criticality?: string };
            if (data.hasRisk) return '#ef4444';
            if (data.criticality === 'critical') return '#f97316';
            return '#94a3b8';
          }}
        />
      </ReactFlow>
    </div>
  );
}
