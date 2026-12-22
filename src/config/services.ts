import {
  Server,
  Network,
  ShieldCheck,
  Cloud,
  HardDrive,
  DatabaseBackup,
  GitBranch,
  Waypoints,
  Wifi,
  Lock,
  MonitorDot,
  ScanSearch,
  KeyRound,
  Code2,
  Layers,
  Terminal,
  Braces,
  Database,
  Plug,
  Globe,
  ShoppingCart,
  Smartphone,
  Apple,
  AppWindow,
  PenTool,
  PhoneCall,
  Cctv,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategorySlug =
  | "infrastructure"
  | "networking"
  | "communications"
  | "software"
  | "web-mobile";

export type ServiceCategory = {
  slug: ServiceCategorySlug;
  /** i18n key under servicesPage.categories.<slug>.{name,description} */
  i18nKey: string;
  /** i18n key under nav.megaMenu.<slug> */
  navKey: string;
  icon: LucideIcon;
  accent: string; // tailwind text color class
};

export type ServiceCapability = {
  /** i18n key under services.items.<slug>.capabilities.<id> */
  key: string;
};

export type Service = {
  slug: string;
  category: ServiceCategorySlug;
  icon: LucideIcon;
  /** i18n key under services.items.<slug>.{title,shortDescription,overview,challenges,solution} */
  i18nKey: string;
  /** i18n keys for capability bullets */
  capabilities: string[];
};

// ─── Categories ────────────────────────────────────────────────────────
export const serviceCategories: ServiceCategory[] = [
  {
    slug: "infrastructure",
    i18nKey: "servicesPage.categories.infrastructure",
    navKey: "nav.megaMenu.infrastructure",
    icon: Server,
    accent: "text-accent-brand",
  },
  {
    slug: "networking",
    i18nKey: "servicesPage.categories.networking",
    navKey: "nav.megaMenu.networking",
    icon: ShieldCheck,
    accent: "text-accent-brand",
  },
  {
    slug: "communications",
    i18nKey: "servicesPage.categories.communications",
    navKey: "nav.megaMenu.communications",
    icon: PhoneCall,
    accent: "text-accent-brand",
  },
  {
    slug: "software",
    i18nKey: "servicesPage.categories.software",
    navKey: "nav.megaMenu.software",
    icon: Code2,
    accent: "text-accent-brand",
  },
  {
    slug: "web-mobile",
    i18nKey: "servicesPage.categories.webMobile",
    navKey: "nav.megaMenu.webMobile",
    icon: Globe,
    accent: "text-accent-brand",
  },
];

// ─── Services (30 items across 5 categories) ──────────────────────────
export const services: Service[] = [
  // IT Infrastructure & Systems
  { slug: "it-equipment-supply", category: "infrastructure", icon: PackageCheck, i18nKey: "services.items.itEquipmentSupply", capabilities: ["assessment", "network", "servers", "workstations"] },
  { slug: "server-architecture", category: "infrastructure", icon: Server, i18nKey: "services.items.serverArchitecture", capabilities: ["rack", "capacity", "redundancy", "firmware"] },
  { slug: "server-administration", category: "infrastructure", icon: Terminal, i18nKey: "services.items.serverAdministration", capabilities: ["linux", "windows", "patching", "automation"] },
  { slug: "virtualization", category: "infrastructure", icon: Layers, i18nKey: "services.items.virtualization", capabilities: ["vmware", "kvm", "migration", "snapshotting"] },
  { slug: "cloud-infrastructure", category: "infrastructure", icon: Cloud, i18nKey: "services.items.cloudInfrastructure", capabilities: ["iaas", "hybrid", "cost", "iac"] },
  { slug: "storage-solutions", category: "infrastructure", icon: HardDrive, i18nKey: "services.items.storageSolutions", capabilities: ["san", "nas", "tiering", "replication"] },
  { slug: "backup-disaster-recovery", category: "infrastructure", icon: DatabaseBackup, i18nKey: "services.items.backupDisasterRecovery", capabilities: ["321", "rpoRto", "testing", "restore"] },
  { slug: "devops-infrastructure", category: "infrastructure", icon: GitBranch, i18nKey: "services.items.devopsInfrastructure", capabilities: ["ci", "cd", "iac", "observability"] },

  // Networking & Cybersecurity
  { slug: "network-design", category: "networking", icon: Waypoints, i18nKey: "services.items.networkDesign", capabilities: ["topology", "segmentation", "capacity", "documentation"] },
  { slug: "lan-wan-architecture", category: "networking", icon: Network, i18nKey: "services.items.lanWanArchitecture", capabilities: ["core", "distribution", "access", "routing"] },
  { slug: "firewall-configuration", category: "networking", icon: ShieldCheck, i18nKey: "services.items.firewallConfiguration", capabilities: ["policies", "idsIps", "inspection", "ha"] },
  { slug: "vpn-solutions", category: "networking", icon: Lock, i18nKey: "services.items.vpnSolutions", capabilities: ["siteToSite", "remote", "zeroTrust", "encryption"] },
  { slug: "network-monitoring", category: "networking", icon: MonitorDot, i18nKey: "services.items.networkMonitoring", capabilities: ["metrics", "alerting", "uptime", "dashboards"] },
  { slug: "security-assessment", category: "networking", icon: ScanSearch, i18nKey: "services.items.securityAssessment", capabilities: ["audit", "vulnerability", "penTest", "report"] },
  { slug: "access-control", category: "networking", icon: KeyRound, i18nKey: "services.items.accessControl", capabilities: ["rbac", "mfa", "sso", "auditLog"] },

  // Communication & Surveillance Systems
  { slug: "voip-systems", category: "communications", icon: PhoneCall, i18nKey: "services.items.voipSystems", capabilities: ["planning", "design", "setup", "management"] },
  { slug: "cctv-systems", category: "communications", icon: Cctv, i18nKey: "services.items.cctvSystems", capabilities: ["assessment", "equipment", "installation", "configuration"] },

  // Software Engineering
  { slug: "custom-software-development", category: "software", icon: Code2, i18nKey: "services.items.customSoftwareDevelopment", capabilities: ["discovery", "architecture", "engineering", "delivery"] },
  { slug: "enterprise-applications", category: "software", icon: Layers, i18nKey: "services.items.enterpriseApplications", capabilities: ["erp", "crm", "workflow", "reporting"] },
  { slug: "backend-development", category: "software", icon: Braces, i18nKey: "services.items.backendDevelopment", capabilities: ["apis", "services", "caching", "queues"] },
  { slug: "api-development", category: "software", icon: Plug, i18nKey: "services.items.apiDevelopment", capabilities: ["rest", "graphql", "auth", "versioning"] },
  { slug: "database-architecture", category: "software", icon: Database, i18nKey: "services.items.databaseArchitecture", capabilities: ["modeling", "indexing", "sharding", "migration"] },
  { slug: "system-integration", category: "software", icon: GitBranch, i18nKey: "services.items.systemIntegration", capabilities: ["middleware", "etl", "webhooks", "monitoring"] },

  // Web & Mobile Solutions
  { slug: "corporate-websites", category: "web-mobile", icon: Globe, i18nKey: "services.items.corporateWebsites", capabilities: ["cms", "seo", "performance", "i18n"] },
  { slug: "web-applications", category: "web-mobile", icon: AppWindow, i18nKey: "services.items.webApplications", capabilities: ["spa", "ssr", "auth", "analytics"] },
  { slug: "ecommerce-platforms", category: "web-mobile", icon: ShoppingCart, i18nKey: "services.items.ecommercePlatforms", capabilities: ["catalog", "payments", "checkout", "inventory"] },
  { slug: "android-applications", category: "web-mobile", icon: Smartphone, i18nKey: "services.items.androidApplications", capabilities: ["native", "kotlin", "offline", "distribution"] },
  { slug: "ios-applications", category: "web-mobile", icon: Apple, i18nKey: "services.items.iosApplications", capabilities: ["native", "swift", "appStore", "distribution"] },
  { slug: "cross-platform-development", category: "web-mobile", icon: AppWindow, i18nKey: "services.items.crossPlatformDevelopment", capabilities: ["flutter", "rn", "shared", "release"] },
  { slug: "ui-ux-design", category: "web-mobile", icon: PenTool, i18nKey: "services.items.uiUxDesign", capabilities: ["research", "wireframes", "prototypes", "designSystem"] },
];

// ─── Helpers ──────────────────────────────────────────────────────────
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategorySlug): Service[] {
  return services.filter((s) => s.category === category);
}

export function getCategoryBySlug(
  slug: ServiceCategorySlug,
): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.slug === slug);
}

export function getRelatedServices(slug: string, limit = 3): Service[] {
  const current = getServiceBySlug(slug);
  if (!current) return [];
  return services
    .filter((s) => s.category === current.category && s.slug !== slug)
    .slice(0, limit);
}

/**
 * Generate static params for [slug] route so all service pages are statically
 * rendered at build time.
 */
export function getServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
