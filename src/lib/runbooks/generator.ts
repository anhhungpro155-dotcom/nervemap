import type { SimulationResult } from '@/lib/incidents/simulator';

export function generateRunbook(result: SimulationResult): string {
  const now = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  let md = '';

  // Title
  md += `# Runbook: ${result.title}\n\n`;

  // Metadata
  md += `> **Ngày tạo:** ${now}  \n`;
  md += `> **Mức độ:** ${result.severity.toUpperCase()}  \n`;
  md += `> **Kịch bản:** ${result.scenario}\n\n`;

  // Situation
  md += `## Tình huống\n\n`;
  md += `${result.description}\n\n`;

  // Severity
  md += `## Mức độ nghiêm trọng\n\n`;
  md += `**${result.severity.toUpperCase()}** — Cần xử lý ngay lập tức.\n\n`;

  // Affected Assets
  if (result.affectedAssets.length > 0) {
    md += `## Tài sản bị ảnh hưởng\n\n`;
    md += `| Tên | Loại | Mức quan trọng | Trạng thái |\n`;
    md += `|-----|------|----------------|------------|\n`;
    for (const asset of result.affectedAssets) {
      md += `| ${asset.name} | ${asset.type} | ${asset.criticality} | ${asset.status} |\n`;
    }
    md += '\n';
  }

  // Affected People
  if (result.affectedPeople.length > 0) {
    md += `## Người liên quan\n\n`;
    md += `| Tên | Vai trò | Email |\n`;
    md += `|-----|---------|-------|\n`;
    for (const person of result.affectedPeople) {
      md += `| ${person.name} | ${person.role} | ${person.email} |\n`;
    }
    md += '\n';
  }

  // Immediate Actions
  md += `## Các bước xử lý ngay\n\n`;
  for (let i = 0; i < result.immediateActions.length; i++) {
    md += `${i + 1}. **${result.immediateActions[i]}**\n`;
  }
  md += '\n';

  // Prevention
  md += `## Phòng ngừa trong tương lai\n\n`;
  md += `- Thường xuyên review access records (mỗi 30 ngày)\n`;
  md += `- Bật MFA cho tất cả tài khoản admin\n`;
  md += `- Thiết lập auto-renew cho domain và dịch vụ quan trọng\n`;
  md += `- Luôn có backup plan cho vendor critical\n`;
  md += `- Agent phải có kill switch trước khi cấp quyền prod\n`;
  md += `- Thực hiện incident drill mỗi quý\n\n`;

  // Emergency Contact
  md += `## Liên hệ khẩn cấp\n\n`;
  md += `| Vai trò | Người | Email |\n`;
  md += `|---------|-------|-------|\n`;
  md += `| Founder/CEO | Nguyễn Minh Anh | anh@lotusdesk.io |\n`;
  md += `| CTO | Trần Quốc Bảo | bao@lotusdesk.io |\n`;
  md += `| Finance | Vũ Thị Phương | phuong@lotusdesk.io |\n\n`;

  md += `---\n\n`;
  md += `*Runbook được tạo tự động bởi NerveMap*\n`;

  return md;
}
