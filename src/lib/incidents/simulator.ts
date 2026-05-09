import type { Asset, Person, AccessRecord, AgentIdentity, SecretEntry, IncidentType } from '@/lib/types';
import { IDS } from '@/lib/seed/ids';
export type { IncidentType } from '@/lib/types';

export interface SimulationResult {
  scenario: IncidentType;
  title: string;
  affectedAssets: Asset[];
  affectedPeople: Person[];
  immediateActions: string[];
  description: string;
  severity: 'critical' | 'high' | 'medium';
}

export interface SimulationContext {
  assets: Asset[];
  people: Person[];
  accessRecords: AccessRecord[];
  agents: AgentIdentity[];
  secrets: SecretEntry[];
}

export function simulateIncident(
  scenario: IncidentType,
  selectedAssetId: string | null,
  ctx: SimulationContext
): SimulationResult {
  switch (scenario) {
    case 'founder_mfa_lost':
      return simulateFounderMfaLost(selectedAssetId, ctx);
    case 'contractor_departed':
      return simulateContractorDeparted(ctx);
    case 'api_key_leak':
      return simulateApiKeyLeak(selectedAssetId, ctx);
    case 'domain_expiring':
      return simulateDomainExpiring(selectedAssetId, ctx);
    case 'vendor_outage':
      return simulateVendorOutage(selectedAssetId, ctx);
    case 'agent_misbehaving':
      return simulateAgentMisbehaving(selectedAssetId, ctx);
    default:
      throw new Error(`Unknown scenario: ${scenario}`);
  }
}

function simulateFounderMfaLost(assetId: string | null, ctx: SimulationContext): SimulationResult {
  const founder = ctx.people.find((p) => p.id === IDS.PERSON_ANH);
  const founderAccess = ctx.accessRecords.filter((r) => r.person_id === IDS.PERSON_ANH);
  const affectedAssets = ctx.assets.filter((a) =>
    founderAccess.some((r) => r.asset_id === a.id)
  );

  return {
    scenario: 'founder_mfa_lost',
    title: 'Founder mất điện thoại/MFA',
    description: 'Founder (Nguyễn Minh Anh) bị mất điện thoại, không thể truy cập MFA. Toàn bộ tài khoản admin bị lock out.',
    severity: 'critical',
    affectedAssets,
    affectedPeople: founder ? [founder] : [],
    immediateActions: [
      'Liên hệ Founder qua kênh dự phòng (SMS, email cá nhân)',
      'Truy cập Google Workspace admin → reset MFA cho Founder',
      'Kiểm tra recovery codes đã lưu',
      'Reset MFA cho GitHub, Stripe, Cloudflare',
      'Xác minh không có truy cập trái phép trong thời gian lockout',
      'Kích hoạt backup admin (Bảo - CTO) làm người liên hệ chính',
      'Sau khi khôi phục: bật MFA lại ngay cho tất cả tài khoản',
    ],
  };
}

function simulateContractorDeparted(ctx: SimulationContext): SimulationResult {
  const contractor = ctx.people.find((p) => p.id === IDS.PERSON_EM);
  const contractorAccess = ctx.accessRecords.filter((r) => r.person_id === IDS.PERSON_EM);
  const affectedAssets = ctx.assets.filter((a) =>
    contractorAccess.some((r) => r.asset_id === a.id)
  );

  return {
    scenario: 'contractor_departed',
    title: 'Contractor rời nhóm',
    description: 'Hoàng Văn Em (Contractor) đã rời nhóm nhưng vẫn có quyền truy cập GitHub và Supabase.',
    severity: 'critical',
    affectedAssets,
    affectedPeople: contractor ? [contractor] : [],
    immediateActions: [
      'Thu hồi quyền truy cập GitHub của Contractor ngay',
      'Thu hồi quyền truy cập Supabase của Contractor',
      'Rotate Supabase keys mà Contractor có quyền truy cập',
      'Kiểm tra Git log xem có commit lạ không',
      'Kiểm tra Supabase audit log xem có query lạ không',
      'Xóa Contractor khỏi Google Workspace (nếu có)',
      'Cập nhật lại access records trong NerveMap',
    ],
  };
}

function simulateApiKeyLeak(assetId: string | null, ctx: SimulationContext): SimulationResult {
  const secret = assetId
    ? ctx.secrets.find((s) => s.asset_id === assetId)
    : ctx.secrets[0];
  const affectedAsset = ctx.assets.find((a) => a.id === (secret?.asset_id ?? assetId));

  return {
    scenario: 'api_key_leak',
    title: 'API Key bị lộ',
    description: `API Key "${secret?.name ?? 'Unknown'}" đã bị lộ trên public repository hoặc log. Cần rotate ngay lập tức.`,
    severity: 'critical',
    affectedAssets: affectedAsset ? [affectedAsset] : [],
    affectedPeople: [],
    immediateActions: [
      'Vô hiệu hóa key bị lộ ngay lập tức trên dashboard nhà cung cấp',
      'Tạo API key mới',
      'Cập nhật key mới trong tất cả môi trường (production, staging, dev)',
      'Kiểm tra logs xem key đã bị sử dụng trái phép chưa',
      'Quét Git history xem key có bị commit không',
      'Xóa key khỏi Git history nếu cần (git filter-branch hoặc BFG)',
      'Thông báo cho team về sự cố',
      'Thiết lập secret scanning cho repository',
    ],
  };
}

function simulateDomainExpiring(assetId: string | null, ctx: SimulationContext): SimulationResult {
  const domain = ctx.assets.find((a) => a.id === IDS.ASSET_DOMAIN);
  const affectedAssets = ctx.assets.filter((a) =>
    ctx.assets.some((link) =>
      a.id === IDS.ASSET_DOMAIN || a.type === 'dns' || a.type === 'email'
    )
  );

  return {
    scenario: 'domain_expiring',
    title: 'Domain sắp hết hạn',
    description: `Domain "lotusdesk.io" sẽ hết hạn trong 12 ngày. Nếu không gia hạn, website, email và tất cả dịch vụ liên quan sẽ ngừng hoạt động.`,
    severity: 'critical',
    affectedAssets: domain ? [domain] : [],
    affectedPeople: [],
    immediateActions: [
      'Đăng nhập nhà registrar ngay hôm nay',
      'Gia hạn domain ít nhất 2 năm',
      'Bật auto-renew cho domain',
      'Xác minh DNS records vẫn còn nguyên',
      'Kiểm tra email xác nhận từ registrar',
      'Cập nhật expiry date trong NerveMap',
      'Đặt lịch nhắc 60 ngày trước lần hết hạn tiếp theo',
    ],
  };
}

function simulateVendorOutage(assetId: string | null, ctx: SimulationContext): SimulationResult {
  const vendor = ctx.assets.find((a) => a.id === IDS.ASSET_SUPABASE);
  const dependentAssets = ctx.assets.filter((a) =>
    a.id === IDS.ASSET_PROD_DB || a.id === IDS.ASSET_DATA_SYNC || a.id === IDS.ASSET_SUPPORT_BOT
  );

  return {
    scenario: 'vendor_outage',
    title: 'Supabase outage',
    description: 'Supabase đang gặp sự cố nghiêm trọng. Production database không khả dụng. Ảnh hưởng đến toàn bộ ứng dụng.',
    severity: 'critical',
    affectedAssets: dependentAssets,
    affectedPeople: [],
    immediateActions: [
      'Kiểm tra status page của Supabase: status.supabase.com',
      'Thông báo cho users qua Slack và status page',
      'Kích hoạt fallback plan (nếu có)',
      'Chuyển sang read-only mode cho ứng dụng',
      'Theo dõi ETA khôi phục từ Supabase',
      'Sau khi khôi phục: kiểm tra data integrity',
      'Post-mortem: đánh giá cần backup plan tốt hơn',
    ],
  };
}

function simulateAgentMisbehaving(assetId: string | null, ctx: SimulationContext): SimulationResult {
  const agent = ctx.agents.find((a) => a.id === IDS.AGENT_DATA_SYNC);
  const owner = ctx.people.find((p) => p.id === agent?.owner_person_id);

  return {
    scenario: 'agent_misbehaving',
    title: 'AI Agent hoạt động bất thường',
    description: `Data Sync Worker đang có hành vi bất thường: truy xuất dữ liệu ngoài scope, gửi request frequency cao. Không có kill switch.`,
    severity: 'critical',
    affectedAssets: [],
    affectedPeople: owner ? [owner] : [],
    immediateActions: [
      'Xác định quyền hiện tại của agent: ' + (agent?.permissions ?? 'unknown'),
      'Liên hệ owner ngay: ' + (owner?.name ?? 'unknown'),
      'Tạm dừng cron job / scheduler chạy agent',
      'Thu hồi credentials mà agent đang sử dụng',
      'Kiểm tra logs xem agent đã truy xuất dữ liệu gì',
      'Giảm permissions của agent xuống mức tối thiểu',
      'Thêm kill switch URL trước khi kích hoạt lại',
      'Review lại toàn bộ agent permissions trong registry',
    ],
  };
}
