'use client';

import { useState } from 'react';
import { simulateIncident, type SimulationResult, type IncidentType } from '@/lib/incidents/simulator';
import { ScenarioSelector } from '@/components/incidents/ScenarioSelector';
import { IncidentForm } from '@/components/incidents/IncidentForm';
import { RunbookViewer } from '@/components/runbooks/RunbookViewer';
import { generateRunbook } from '@/lib/runbooks/generator';
import { Card } from '@/components/ui/Card';
import type { Asset, Person, AccessRecord, AgentIdentity, SecretEntry } from '@/lib/types';

interface IncidentsClientProps {
  assets: Asset[];
  people: Person[];
  accessRecords: AccessRecord[];
  agents: AgentIdentity[];
  secrets: SecretEntry[];
}

export function IncidentsClient({ assets, people, accessRecords, agents, secrets }: IncidentsClientProps) {
  const [selectedScenario, setSelectedScenario] = useState<IncidentType | null>(null);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [runbook, setRunbook] = useState<string>('');

  const handleSimulate = (scenario: IncidentType, assetId: string | null) => {
    const simResult = simulateIncident(scenario, assetId, {
      assets, people, accessRecords, agents, secrets,
    });

    setResult(simResult);
    setRunbook(generateRunbook(simResult));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Mô phỏng sự cố</h2>
        <p className="text-sm text-slate-500">
          Chọn kịch bản sự cố để mô phỏng và tạo runbook xử lý
        </p>
      </div>

      <ScenarioSelector
        selected={selectedScenario}
        onSelect={setSelectedScenario}
      />

      {selectedScenario && (
        <IncidentForm
          scenario={selectedScenario}
          onSimulate={handleSimulate}
        />
      )}

      {result && runbook && (
        <Card title="Runbook">
          <RunbookViewer markdown={runbook} />
        </Card>
      )}
    </div>
  );
}
