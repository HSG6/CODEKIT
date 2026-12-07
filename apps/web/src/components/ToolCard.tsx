import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, BookmarkCheck } from 'lucide-react';
import type { ReactElement } from 'react';
import type { ToolDefinition } from '@codekit/shared-types';
import { useLocale } from '../i18n';
import { useAppState } from '../state/AppState';

export function ToolCard({ tool, compact = false }: { tool: ToolDefinition; compact?: boolean }) {
  const { locale, t } = useLocale();
  const { favorites, toggleFavorite } = useAppState();
  const favorite = favorites.includes(tool.id);
  return (
    <article className={`tool-card ${compact ? 'tool-card-compact' : ''}`}>
      <Link className="tool-card-link" to={`/${locale}${tool.route}`}>
        <div className="tool-card-top">
          <span className={`tool-icon tool-icon-${tool.category}`}>
            <ToolGlyph icon={tool.icon} />
          </span>
          <ArrowUpRight size={16} className="tool-card-arrow" />
        </div>
        <h3>{locale === 'ar' ? tool.nameAr : tool.name}</h3>
        <p>{locale === 'ar' ? tool.descriptionAr : tool.description}</p>
        {!compact && (
          <div className="tool-card-footer">
            <span className="tag">{tool.category}</span>
            <span className="tool-local">{isLocalTool(tool) ? t('Local-first') : t('Live data')}</span>
          </div>
        )}
      </Link>
      <button
        className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
        onClick={() => toggleFavorite(tool.id)}
        aria-label={favorite ? t('Remove from favorites') : t('Add to favorites')}
        type="button"
      >
        {favorite ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
      </button>
    </article>
  );
}

function isLocalTool(tool: ToolDefinition): boolean {
  if (tool.local !== undefined) return tool.local;
  if (tool.category === 'code' || tool.category === 'design' || tool.category === 'workspace') return true;
  return ['secret-scanner', 'env-validator', 'headers-inspector'].includes(tool.id);
}

import {
  Activity,
  BarChart3,
  Binary,
  Blocks,
  BookOpen,
  Bookmark as BookmarkIcon,
  Brain,
  Braces,
  CalendarClock,
  CheckCircle2,
  CircleDot,
  Clock3,
  Code2,
  CodeXml,
  Columns2,
  Container,
  Contrast,
  Database,
  Download,
  Eye,
  FileCode,
  FileCode2,
  FileKey,
  FileKey2,
  FileText,
  Fingerprint,
  FolderGit2,
  GitCompare,
  GitCommitHorizontal,
  GitMerge,
  Github,
  Globe2,
  HardDrive,
  Hash,
  HeartHandshake,
  HelpCircle,
  KeyRound,
  LayoutDashboard,
  Library,
  Link as LinkIcon,
  List,
  MessageSquareCode,
  Minimize2,
  MonitorSmartphone,
  Network,
  Orbit,
  Package,
  Palette,
  Regex,
  Scale,
  ScanSearch,
  Search,
  Send,
  Settings2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Shrink,
  Sparkles,
  Sprout,
  Table2,
  Tag,
  Terminal,
  Timer,
  TrendingUp,
  Unlink,
  Users,
  UserRoundCheck,
  Waves,
  Waypoints,
  Workflow
} from 'lucide-react';

export function ToolGlyph({ icon }: { icon: string }) {
  const props = { size: 19, strokeWidth: 1.8 };
  const icons: Record<string, ReactElement> = {
    Activity: <Activity {...props} />,
    BarChart3: <BarChart3 {...props} />,
    Binary: <Binary {...props} />,
    Blocks: <Blocks {...props} />,
    BookOpen: <BookOpen {...props} />,
    Bookmark: <BookmarkIcon {...props} />,
    Brain: <Brain {...props} />,
    Braces: <Braces {...props} />,
    CalendarClock: <CalendarClock {...props} />,
    CheckCircle2: <CheckCircle2 {...props} />,
    CircleDot: <CircleDot {...props} />,
    Clock3: <Clock3 {...props} />,
    Code2: <Code2 {...props} />,
    CodeXml: <CodeXml {...props} />,
    Columns2: <Columns2 {...props} />,
    Container: <Container {...props} />,
    Contrast: <Contrast {...props} />,
    Database: <Database {...props} />,
    Download: <Download {...props} />,
    Eye: <Eye {...props} />,
    FileCode: <FileCode {...props} />,
    FileCode2: <FileCode2 {...props} />,
    FileKey: <FileKey {...props} />,
    FileKey2: <FileKey2 {...props} />,
    FileText: <FileText {...props} />,
    Fingerprint: <Fingerprint {...props} />,
    FolderGit2: <FolderGit2 {...props} />,
    GitCompare: <GitCompare {...props} />,
    GitCommitHorizontal: <GitCommitHorizontal {...props} />,
    GitMerge: <GitMerge {...props} />,
    Github: <Github {...props} />,
    Globe2: <Globe2 {...props} />,
    HardDrive: <HardDrive {...props} />,
    Hash: <Hash {...props} />,
    HeartHandshake: <HeartHandshake {...props} />,
    HelpCircle: <HelpCircle {...props} />,
    KeyRound: <KeyRound {...props} />,
    LayoutDashboard: <LayoutDashboard {...props} />,
    Library: <Library {...props} />,
    Link: <LinkIcon {...props} />,
    List: <List {...props} />,
    MessageSquareCode: <MessageSquareCode {...props} />,
    Minimize2: <Minimize2 {...props} />,
    MonitorSmartphone: <MonitorSmartphone {...props} />,
    Network: <Network {...props} />,
    Orbit: <Orbit {...props} />,
    Package: <Package {...props} />,
    Palette: <Palette {...props} />,
    Regex: <Regex {...props} />,
    Scale: <Scale {...props} />,
    ScanSearch: <ScanSearch {...props} />,
    Search: <Search {...props} />,
    Send: <Send {...props} />,
    Settings2: <Settings2 {...props} />,
    Shield: <Shield {...props} />,
    ShieldAlert: <ShieldAlert {...props} />,
    ShieldCheck: <ShieldCheck {...props} />,
    Shrink: <Shrink {...props} />,
    Sparkles: <Sparkles {...props} />,
    Sprout: <Sprout {...props} />,
    Table2: <Table2 {...props} />,
    Tag: <Tag {...props} />,
    Terminal: <Terminal {...props} />,
    Timer: <Timer {...props} />,
    TrendingUp: <TrendingUp {...props} />,
    Unlink: <Unlink {...props} />,
    Users: <Users {...props} />,
    UserRoundCheck: <UserRoundCheck {...props} />,
    Waves: <Waves {...props} />,
    Waypoints: <Waypoints {...props} />,
    Workflow: <Workflow {...props} />
  };
  return icons[icon] ?? <Code2 {...props} />;
}
