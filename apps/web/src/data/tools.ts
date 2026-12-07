import type { ToolDefinition } from '@codekit/shared-types';

const primaryTools: ToolDefinition[] = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    nameAr: 'منسّق JSON',
    description: 'Format and validate JSON with precise error reporting.',
    descriptionAr: 'نسّق وتحقق من JSON مع رسائل خطأ دقيقة.',
    category: 'code',
    icon: 'Braces',
    route: '/tools/json-formatter',
    tags: ['json', 'format', 'validate'],
    featured: true
  },
  {
    id: 'json-validator',
    name: 'JSON Validator',
    nameAr: 'مدقق JSON',
    description: 'Find syntax issues before they reach production.',
    descriptionAr: 'اكتشف أخطاء الصياغة قبل وصولها إلى الإنتاج.',
    category: 'code',
    icon: 'CheckCircle2',
    route: '/tools/json-validator',
    tags: ['json', 'validate'],
    featured: true
  },
  {
    id: 'json-minifier',
    name: 'JSON Minifier',
    nameAr: 'مُصغّر JSON',
    description: 'Remove whitespace from JSON payloads.',
    descriptionAr: 'أزل المسافات الزائدة من بيانات JSON.',
    category: 'code',
    icon: 'Minimize2',
    route: '/tools/json-minifier',
    tags: ['json', 'minify']
  },
  {
    id: 'xml-formatter',
    name: 'XML Formatter',
    nameAr: 'منسّق XML',
    description: 'Make XML documents readable and structured.',
    descriptionAr: 'اجعل مستندات XML مقروءة ومنظمة.',
    category: 'code',
    icon: 'FileCode2',
    route: '/tools/xml-formatter',
    tags: ['xml']
  },
  {
    id: 'yaml-formatter',
    name: 'YAML Formatter',
    nameAr: 'منسّق YAML',
    description: 'Normalize YAML indentation and key spacing.',
    descriptionAr: 'وحّد تنسيق YAML والمسافات البادئة.',
    category: 'code',
    icon: 'FileText',
    route: '/tools/yaml-formatter',
    tags: ['yaml']
  },
  {
    id: 'toml-formatter',
    name: 'TOML Formatter',
    nameAr: 'منسّق TOML',
    description: 'Clean up TOML configuration files.',
    descriptionAr: 'نظّف ملفات إعدادات TOML.',
    category: 'code',
    icon: 'Settings2',
    route: '/tools/toml-formatter',
    tags: ['toml']
  },
  {
    id: 'html-formatter',
    name: 'HTML Formatter',
    nameAr: 'منسّق HTML',
    description: 'Pretty-print HTML with readable nesting.',
    descriptionAr: 'نسّق HTML بعرض هرمي واضح.',
    category: 'code',
    icon: 'Globe2',
    route: '/tools/html-formatter',
    tags: ['html']
  },
  {
    id: 'css-formatter',
    name: 'CSS Formatter',
    nameAr: 'منسّق CSS',
    description: 'Format CSS rules consistently.',
    descriptionAr: 'نسّق قواعد CSS باتساق.',
    category: 'code',
    icon: 'Palette',
    route: '/tools/css-formatter',
    tags: ['css']
  },
  {
    id: 'css-minifier',
    name: 'CSS Minifier',
    nameAr: 'مُصغّر CSS',
    description: 'Compress CSS for production delivery.',
    descriptionAr: 'ضغط CSS للتسليم في الإنتاج.',
    category: 'code',
    icon: 'Shrink',
    route: '/tools/css-minifier',
    tags: ['css']
  },
  {
    id: 'javascript-formatter',
    name: 'JavaScript Formatter',
    nameAr: 'منسّق JavaScript',
    description: 'Format JavaScript source without executing it.',
    descriptionAr: 'نسّق كود JavaScript دون تشغيله.',
    category: 'code',
    icon: 'FileCode',
    route: '/tools/javascript-formatter',
    tags: ['javascript']
  },
  {
    id: 'javascript-minifier',
    name: 'JavaScript Minifier',
    nameAr: 'مُصغّر JavaScript',
    description: 'Strip comments and unnecessary whitespace.',
    descriptionAr: 'احذف التعليقات والمسافات غير الضرورية.',
    category: 'code',
    icon: 'Shrink',
    route: '/tools/javascript-minifier',
    tags: ['javascript']
  },
  {
    id: 'typescript-formatter',
    name: 'TypeScript Formatter',
    nameAr: 'منسّق TypeScript',
    description: 'Use TypeScript-aware formatting rules.',
    descriptionAr: 'استخدم قواعد تنسيق مدركة لـ TypeScript.',
    category: 'code',
    icon: 'FileCode2',
    route: '/tools/typescript-formatter',
    tags: ['typescript']
  },
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    nameAr: 'منسّق SQL',
    description: 'Make SQL queries easier to scan.',
    descriptionAr: 'اجعل استعلامات SQL أسهل للقراءة.',
    category: 'code',
    icon: 'Database',
    route: '/tools/sql-formatter',
    tags: ['sql']
  },
  {
    id: 'markdown-editor',
    name: 'Markdown Editor',
    nameAr: 'محرّر Markdown',
    description: 'Write Markdown with a live, local preview.',
    descriptionAr: 'اكتب Markdown مع معاينة محلية حية.',
    category: 'code',
    icon: 'FileText',
    route: '/tools/markdown-editor',
    tags: ['markdown']
  },
  {
    id: 'markdown-previewer',
    name: 'Markdown Previewer',
    nameAr: 'عارض Markdown',
    description: 'Preview Markdown safely in the browser.',
    descriptionAr: 'اعرض Markdown بأمان داخل المتصفح.',
    category: 'code',
    icon: 'Eye',
    route: '/tools/markdown-previewer',
    tags: ['markdown']
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    nameAr: 'مختبر Regex',
    description: 'Test expressions and inspect every match.',
    descriptionAr: 'اختبر التعبيرات وافحص كل نتيجة مطابقة.',
    category: 'code',
    icon: 'Regex',
    route: '/tools/regex-tester',
    tags: ['regex']
  },
  {
    id: 'regex-explainer',
    name: 'Regex Explanation',
    nameAr: 'شرح Regex',
    description: 'Break a regular expression into readable parts.',
    descriptionAr: 'قسّم التعبير النمطي إلى أجزاء مقروءة.',
    category: 'code',
    icon: 'HelpCircle',
    route: '/tools/regex-explainer',
    tags: ['regex']
  },
  {
    id: 'code-diff',
    name: 'Code Diff',
    nameAr: 'مقارنة الكود',
    description: 'Compare two text versions line by line.',
    descriptionAr: 'قارن نسختين من النص سطراً بسطر.',
    category: 'code',
    icon: 'GitCompare',
    route: '/tools/code-diff',
    tags: ['diff', 'git']
  },
  {
    id: 'code-comparison',
    name: 'Code Comparison',
    nameAr: 'مقارنة نصوص الكود',
    description: 'A focused side-by-side code comparison.',
    descriptionAr: 'أداة مقارنة أكواد جنباً إلى جنب.',
    category: 'code',
    icon: 'Columns2',
    route: '/tools/code-comparison',
    tags: ['diff']
  },
  {
    id: 'line-counter',
    name: 'Line Counter',
    nameAr: 'عدّاد الأسطر',
    description: 'Count lines, words, and characters instantly.',
    descriptionAr: 'عدّ الأسطر والكلمات والحروف فوراً.',
    category: 'code',
    icon: 'List',
    route: '/tools/line-counter',
    tags: ['text']
  },
  {
    id: 'code-statistics',
    name: 'Code Statistics',
    nameAr: 'إحصاءات الكود',
    description: 'Understand the size of a source file.',
    descriptionAr: 'افهم حجم ملف الكود بسهولة.',
    category: 'code',
    icon: 'BarChart3',
    route: '/tools/code-statistics',
    tags: ['text']
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    nameAr: 'مولّد الهاش',
    description: 'Generate SHA-1, SHA-256, and SHA-512 hashes.',
    descriptionAr: 'ولّد بصمات SHA-1 وSHA-256 وSHA-512.',
    category: 'code',
    icon: 'Hash',
    route: '/tools/hash-generator',
    tags: ['hash', 'security']
  },
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder',
    nameAr: 'مشفّر Base64',
    description: 'Encode text as Base64 locally in your browser.',
    descriptionAr: 'شفّر النص بصيغة Base64 محلياً في متصفحك.',
    category: 'code',
    icon: 'Binary',
    route: '/tools/base64-encoder',
    tags: ['base64']
  },
  {
    id: 'base64-decoder',
    name: 'Base64 Decoder',
    nameAr: 'فاكّ Base64',
    description: 'Decode Base64 text locally in your browser.',
    descriptionAr: 'فك ترميز Base64 محلياً في متصفحك.',
    category: 'code',
    icon: 'FileKey2',
    route: '/tools/base64-decoder',
    tags: ['base64']
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder',
    nameAr: 'مشفّر URL',
    description: 'Encode URLs and query values safely.',
    descriptionAr: 'شفّر الروابط ومعاملات الاستعلام بأمان.',
    category: 'code',
    icon: 'Link',
    route: '/tools/url-encoder',
    tags: ['url']
  },
  {
    id: 'url-decoder',
    name: 'URL Decoder',
    nameAr: 'فاكّ URL',
    description: 'Decode percent-encoded URL values.',
    descriptionAr: 'فك ترميز قيم URL المشفرة.',
    category: 'code',
    icon: 'Unlink',
    route: '/tools/url-decoder',
    tags: ['url']
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    nameAr: 'مولّد UUID',
    description: 'Create cryptographically secure v4 UUIDs.',
    descriptionAr: 'أنشئ معرّفات UUID v4 آمنة.',
    category: 'code',
    icon: 'Fingerprint',
    route: '/tools/uuid-generator',
    tags: ['uuid']
  },
  {
    id: 'jwt-decoder',
    name: 'JWT Decoder',
    nameAr: 'فاكّ JWT',
    description: 'Decode JWT payloads; signatures are not verified.',
    descriptionAr: 'فك ترميز JWT؛ لا يتم التحقق من التوقيع.',
    category: 'code',
    icon: 'KeyRound',
    route: '/tools/jwt-decoder',
    tags: ['jwt', 'security']
  },
  {
    id: 'jwt-inspector',
    name: 'JWT Structure Inspector',
    nameAr: 'مفتش بنية JWT',
    description: 'Inspect JWT claims and expiration times.',
    descriptionAr: 'افحص مطالبات JWT وأوقات الانتهاء.',
    category: 'code',
    icon: 'ScanSearch',
    route: '/tools/jwt-inspector',
    tags: ['jwt', 'security']
  },
  {
    id: 'timestamp-converter',
    name: 'Timestamp Converter',
    nameAr: 'محوّل الطابع الزمني',
    description: 'Convert Unix timestamps and ISO dates.',
    descriptionAr: 'حوّل الطوابع الزمنية Unix وتواريخ ISO.',
    category: 'code',
    icon: 'Clock3',
    route: '/tools/timestamp-converter',
    tags: ['time']
  },
  {
    id: 'github-profile-analyzer',
    name: 'GitHub Profile Analyzer',
    nameAr: 'محلل ملف GitHub',
    description: 'Inspect public GitHub profiles and repositories.',
    descriptionAr: 'افحص ملفات GitHub العامة ومستودعاتها.',
    category: 'github',
    icon: 'Github',
    route: '/github',
    tags: ['github', 'profile'],
    featured: true
  },
  {
    id: 'github-repository-analyzer',
    name: 'Repository Analyzer',
    nameAr: 'محلل المستودع',
    description: 'Explore repository health and metadata.',
    descriptionAr: 'استكشف صحة المستودع وبياناته الوصفية.',
    category: 'github',
    icon: 'FolderGit2',
    route: '/github?repo=',
    tags: ['github', 'repo'],
    featured: true
  },
  {
    id: 'github-search',
    name: 'Repository Search',
    nameAr: 'البحث عن المستودعات',
    description: 'Search public repositories using GitHub.',
    descriptionAr: 'ابحث في المستودعات العامة عبر GitHub.',
    category: 'github',
    icon: 'Search',
    route: '/github?search=',
    tags: ['github', 'search']
  },
  {
    id: 'github-user-search',
    name: 'GitHub User Search',
    nameAr: 'البحث عن المستخدمين',
    description: 'Find public GitHub users.',
    descriptionAr: 'اعثر على مستخدمي GitHub العامين.',
    category: 'github',
    icon: 'Users',
    route: '/github?users=',
    tags: ['github', 'users']
  },
  {
    id: 'github-contributors',
    name: 'Contributor Explorer',
    nameAr: 'مستكشف المساهمين',
    description: 'List contributors for a public repository.',
    descriptionAr: 'اعرض مساهمي المستودع العام.',
    category: 'github',
    icon: 'UserRoundCheck',
    route: '/github?contributors=',
    tags: ['github']
  },
  {
    id: 'github-releases',
    name: 'Release Explorer',
    nameAr: 'مستكشف الإصدارات',
    description: 'Browse releases and their notes.',
    descriptionAr: 'تصفح الإصدارات وملاحظاتها.',
    category: 'github',
    icon: 'Tag',
    route: '/github?releases=',
    tags: ['github']
  },
  {
    id: 'github-actions',
    name: 'Actions Workflow Explorer',
    nameAr: 'مستكشف GitHub Actions',
    description: 'Inspect public workflow definitions.',
    descriptionAr: 'افحص تعريفات سير العمل العامة.',
    category: 'github',
    icon: 'Workflow',
    route: '/github?actions=',
    tags: ['github', 'actions']
  },
  {
    id: 'github-events',
    name: 'GitHub Events Viewer',
    nameAr: 'عارض أحداث GitHub',
    description: 'Read public GitHub event activity.',
    descriptionAr: 'اطّلع على نشاط الأحداث العام في GitHub.',
    category: 'github',
    icon: 'Activity',
    route: '/github?events=',
    tags: ['github']
  },
  {
    id: 'npm-package-explorer',
    name: 'npm Package Explorer',
    nameAr: 'مستكشف حزم npm',
    description: 'Inspect real npm registry metadata.',
    descriptionAr: 'افحص بيانات سجل npm الحقيقية.',
    category: 'packages',
    icon: 'Package',
    route: '/packages',
    tags: ['npm', 'package'],
    featured: true
  },
  {
    id: 'npm-package-search',
    name: 'npm Package Search',
    nameAr: 'البحث عن حزم npm',
    description: 'Search packages from the npm registry.',
    descriptionAr: 'ابحث في الحزم عبر سجل npm.',
    category: 'packages',
    icon: 'Search',
    route: '/packages?search=',
    tags: ['npm', 'search']
  },
  {
    id: 'npm-downloads',
    name: 'Package Download Statistics',
    nameAr: 'إحصاءات تنزيل الحزم',
    description: 'View downloads from npm downloads API.',
    descriptionAr: 'اطّلع على التنزيلات من واجهة npm الرسمية.',
    category: 'packages',
    icon: 'Download',
    route: '/packages?downloads=',
    tags: ['npm', 'analytics']
  },
  {
    id: 'npm-dependencies',
    name: 'Dependency Viewer',
    nameAr: 'عارض الاعتماديات',
    description: 'Explore package dependencies.',
    descriptionAr: 'استكشف اعتماديات الحزمة.',
    category: 'packages',
    icon: 'Network',
    route: '/packages?dependencies=',
    tags: ['npm']
  },
  {
    id: 'npm-license',
    name: 'Package License Checker',
    nameAr: 'مدقق تراخيص الحزم',
    description: 'Check the published package license.',
    descriptionAr: 'تحقق من ترخيص الحزمة المنشورة.',
    category: 'packages',
    icon: 'Scale',
    route: '/packages?license=',
    tags: ['npm', 'license']
  },
  {
    id: 'api-client',
    name: 'REST API Client',
    nameAr: 'عميل REST API',
    description: 'Make HTTP requests and inspect responses.',
    descriptionAr: 'أرسل طلبات HTTP وافحص الاستجابات.',
    category: 'apis',
    icon: 'Send',
    route: '/apis',
    tags: ['http', 'api'],
    featured: true
  },
  {
    id: 'graphql-playground',
    name: 'GraphQL Playground',
    nameAr: 'ساحة GraphQL',
    description: 'Run GraphQL queries against public APIs.',
    descriptionAr: 'نفّذ استعلامات GraphQL على واجهات عامة.',
    category: 'apis',
    icon: 'Orbit',
    route: '/apis?graphql=',
    tags: ['graphql']
  },
  {
    id: 'curl-generator',
    name: 'cURL Generator',
    nameAr: 'مولّد cURL',
    description: 'Build copyable cURL commands.',
    descriptionAr: 'أنشئ أوامر cURL قابلة للنسخ.',
    category: 'apis',
    icon: 'Terminal',
    route: '/apis?curl=',
    tags: ['curl']
  },
  {
    id: 'status-codes',
    name: 'HTTP Status Code Explorer',
    nameAr: 'مستكشف رموز HTTP',
    description: 'Look up HTTP status codes and meaning.',
    descriptionAr: 'ابحث عن رموز HTTP ومعانيها.',
    category: 'apis',
    icon: 'CircleDot',
    route: '/apis?status=',
    tags: ['http']
  },
  {
    id: 'osv-scanner',
    name: 'OSV Vulnerability Lookup',
    nameAr: 'بحث ثغرات OSV',
    description: 'Look up vulnerabilities in the OSV database.',
    descriptionAr: 'ابحث عن الثغرات في قاعدة OSV.',
    category: 'security',
    icon: 'ShieldAlert',
    route: '/security',
    tags: ['security', 'osv'],
    featured: true
  },
  {
    id: 'npm-vulnerability-scanner',
    name: 'npm Vulnerability Scanner',
    nameAr: 'ماسح ثغرات npm',
    description: 'Check package.json dependencies against OSV advisories.',
    descriptionAr: 'افحص اعتماديات package.json مقابل إرشادات OSV.',
    category: 'security',
    icon: 'Package',
    route: '/tools/npm-vulnerability-scanner',
    tags: ['security', 'npm', 'osv']
  },
  {
    id: 'secret-scanner',
    name: 'Secret Pattern Scanner',
    nameAr: 'ماسح الأسرار',
    description: 'Scan content locally for common secret patterns.',
    descriptionAr: 'افحص المحتوى محلياً بحثاً عن أسرار شائعة.',
    category: 'security',
    icon: 'ScanSearch',
    route: '/security?secrets=',
    tags: ['security', 'local']
  },
  {
    id: 'env-validator',
    name: 'Environment File Validator',
    nameAr: 'مدقق ملفات البيئة',
    description: 'Validate .env syntax and identify sensitive keys.',
    descriptionAr: 'تحقق من صيغة ملفات .env وحدد المفاتيح الحساسة.',
    category: 'security',
    icon: 'FileKey',
    route: '/security?env=',
    tags: ['security', 'local']
  },
  {
    id: 'headers-inspector',
    name: 'Security Headers Inspector',
    nameAr: 'مفتش رؤوس الأمان',
    description: 'Review response security headers.',
    descriptionAr: 'راجع رؤوس أمان الاستجابة.',
    category: 'security',
    icon: 'ShieldCheck',
    route: '/security?headers=',
    tags: ['security']
  },
  {
    id: 'color-palette',
    name: 'Color Palette Generator',
    nameAr: 'مولّد لوحة الألوان',
    description: 'Generate tonal palettes from a base color.',
    descriptionAr: 'ولّد لوحات لونية من لون أساسي.',
    category: 'design',
    icon: 'Palette',
    route: '/design',
    tags: ['color'],
    featured: true
  },
  {
    id: 'contrast-checker',
    name: 'Contrast Checker',
    nameAr: 'مدقق التباين',
    description: 'Check WCAG contrast ratios.',
    descriptionAr: 'تحقق من نسب التباين وفق WCAG.',
    category: 'design',
    icon: 'Contrast',
    route: '/design?contrast=',
    tags: ['color', 'accessibility']
  },
  {
    id: 'gradient-builder',
    name: 'CSS Gradient Builder',
    nameAr: 'باني التدرجات',
    description: 'Build production-ready CSS gradients.',
    descriptionAr: 'أنشئ تدرجات CSS جاهزة للإنتاج.',
    category: 'design',
    icon: 'Waves',
    route: '/design?gradient=',
    tags: ['css']
  },
  {
    id: 'svg-optimizer',
    name: 'SVG Optimizer',
    nameAr: 'مُحسّن SVG',
    description: 'Remove safe formatting overhead from SVG.',
    descriptionAr: 'أزل التنسيق الزائد الآمن من SVG.',
    category: 'design',
    icon: 'Sparkles',
    route: '/design?svg=',
    tags: ['svg']
  },
  {
    id: 'svg-to-jsx',
    name: 'SVG to JSX Converter',
    nameAr: 'محوّل SVG إلى JSX',
    description: 'Convert SVG attributes to React JSX.',
    descriptionAr: 'حوّل سمات SVG إلى React JSX.',
    category: 'design',
    icon: 'Code2',
    route: '/design?jsx=',
    tags: ['svg', 'react']
  },
  {
    id: 'ai-code-explainer',
    name: 'AI Code Explainer',
    nameAr: 'شرح الكود بالذكاء الاصطناعي',
    description: 'Explain code with a configured AI provider.',
    descriptionAr: 'اشرح الكود باستخدام مزود ذكاء اصطناعي مُهيأ.',
    category: 'ai',
    icon: 'Brain',
    route: '/ai',
    tags: ['ai', 'code'],
    featured: true
  },
  {
    id: 'ai-code-review',
    name: 'AI Code Review',
    nameAr: 'مراجعة الكود بالذكاء الاصطناعي',
    description: 'Request a structured review of your code.',
    descriptionAr: 'اطلب مراجعة منظمة للكود الخاص بك.',
    category: 'ai',
    icon: 'MessageSquareCode',
    route: '/ai?mode=review',
    tags: ['ai']
  },
  {
    id: 'ai-readme',
    name: 'AI README Generator',
    nameAr: 'مولّد README بالذكاء الاصطناعي',
    description: 'Draft a README from project details.',
    descriptionAr: 'أنشئ مسودة README من تفاصيل المشروع.',
    category: 'ai',
    icon: 'BookOpen',
    route: '/ai?mode=readme',
    tags: ['ai']
  },
  {
    id: 'ai-commit-message',
    name: 'AI Commit Message Generator',
    nameAr: 'مولّد رسائل Commit بالذكاء الاصطناعي',
    description: 'Draft conventional commit messages.',
    descriptionAr: 'اكتب رسائل commit بالنمط التقليدي.',
    category: 'ai',
    icon: 'GitCommitHorizontal',
    route: '/ai?mode=commit',
    tags: ['ai', 'git']
  },
  {
    id: 'vscode-search',
    name: 'VS Code Extension Search',
    nameAr: 'البحث عن إضافات VS Code',
    description: 'Search the official VS Code Marketplace.',
    descriptionAr: 'ابحث في سوق VS Code الرسمي.',
    category: 'extensions',
    icon: 'Blocks',
    route: '/extensions',
    tags: ['extensions'],
    featured: true
  },
  {
    id: 'snippet-library',
    name: 'Snippet Library',
    nameAr: 'مكتبة المقتطفات',
    description: 'Keep reusable snippets in local storage.',
    descriptionAr: 'احتفظ بمقتطفات قابلة لإعادة الاستخدام محلياً.',
    category: 'workspace',
    icon: 'Library',
    route: '/workspace',
    tags: ['local'],
    featured: true
  },
  {
    id: 'gitignore-generator',
    name: 'Gitignore Generator',
    nameAr: 'مولّد Gitignore',
    description: 'Generate a focused .gitignore file.',
    descriptionAr: 'ولّد ملف .gitignore مركزاً.',
    category: 'workspace',
    icon: 'Shield',
    route: '/workspace?tool=gitignore',
    tags: ['git', 'local']
  },
  {
    id: 'docker-compose-validator',
    name: 'Docker Compose Validator',
    nameAr: 'مدقق Docker Compose',
    description: 'Validate a simple Compose service definition.',
    descriptionAr: 'تحقق من تعريف خدمة Compose بسيط.',
    category: 'workspace',
    icon: 'Container',
    route: '/workspace?tool=compose',
    tags: ['docker']
  },
  {
    id: 'cron-builder',
    name: 'Cron Expression Builder',
    nameAr: 'باني Cron',
    description: 'Build and understand cron expressions.',
    descriptionAr: 'أنشئ تعبيرات Cron وافهمها.',
    category: 'workspace',
    icon: 'CalendarClock',
    route: '/workspace?tool=cron',
    tags: ['cron']
  },
  {
    id: 'open-source-trending',
    name: 'Open Source Trending',
    nameAr: 'المشاريع المفتوحة الشائعة',
    description: 'Discover real trending repositories.',
    descriptionAr: 'اكتشف مستودعات شائعة حقيقية.',
    category: 'opensource',
    icon: 'TrendingUp',
    route: '/open-source',
    tags: ['github', 'trending'],
    featured: true
  },
  {
    id: 'good-first-issues',
    name: 'Good First Issues Finder',
    nameAr: 'مكتشف المشكلات الأولى',
    description: 'Find beginner-friendly GitHub issues.',
    descriptionAr: 'اعثر على مشكلات مناسبة للمبتدئين.',
    category: 'opensource',
    icon: 'Sprout',
    route: '/open-source?issues=',
    tags: ['github', 'issues']
  }
];

const additionalTool = (
  id: string,
  name: string,
  nameAr: string,
  description: string,
  descriptionAr: string,
  icon = 'Braces',
  category: ToolDefinition['category'] = 'code'
): ToolDefinition => ({
  id,
  name,
  nameAr,
  description,
  descriptionAr,
  category,
  icon,
  route: `/tools/${id}`,
  tags: [id.replace(/-/g, ' ')],
  local: true
});

const additionalTools: ToolDefinition[] = [
  additionalTool(
    'json-to-csv',
    'JSON to CSV',
    'JSON إلى CSV',
    'Convert an array of JSON objects into CSV.',
    'حوّل مصفوفة كائنات JSON إلى CSV.',
    'Table2'
  ),
  additionalTool(
    'csv-to-json',
    'CSV to JSON',
    'CSV إلى JSON',
    'Parse CSV rows into JSON objects.',
    'حلل صفوف CSV إلى كائنات JSON.',
    'Table2'
  ),
  additionalTool(
    'json-path',
    'JSON Path Query',
    'استعلام JSON Path',
    'Read a value from JSON with a dotted path.',
    'اقرأ قيمة من JSON باستخدام مسار.',
    'Waypoints'
  ),
  additionalTool(
    'json-pointer',
    'JSON Pointer',
    'مؤشر JSON',
    'Resolve an RFC 6901 JSON Pointer.',
    'حل مؤشر JSON وفق RFC 6901.',
    'Waypoints'
  ),
  additionalTool(
    'json-merge-patch',
    'JSON Merge Patch',
    'دمج JSON',
    'Apply an RFC 7396 JSON Merge Patch.',
    'طبّق دمج JSON وفق RFC 7396.',
    'GitMerge'
  ),
  additionalTool(
    'json-diff',
    'JSON Diff',
    'فرق JSON',
    'Compare two JSON documents by path.',
    'قارن مستندَي JSON حسب المسار.',
    'GitCompare'
  ),
  additionalTool(
    'yaml-to-json',
    'YAML to JSON',
    'YAML إلى JSON',
    'Convert basic YAML mappings to JSON.',
    'حوّل تحويلات YAML الأساسية إلى JSON.',
    'FileCode2'
  ),
  additionalTool(
    'json-to-yaml',
    'JSON to YAML',
    'JSON إلى YAML',
    'Serialize JSON objects as readable YAML.',
    'سلسل كائنات JSON إلى YAML مقروء.',
    'FileCode2'
  ),
  additionalTool(
    'xml-to-json',
    'XML to JSON',
    'XML إلى JSON',
    'Convert basic XML documents to JSON.',
    'حوّل مستندات XML الأساسية إلى JSON.',
    'CodeXml'
  ),
  additionalTool(
    'json-to-xml',
    'JSON to XML',
    'JSON إلى XML',
    'Serialize JSON as an XML document.',
    'سلسل JSON إلى مستند XML.',
    'CodeXml'
  ),
  additionalTool(
    'toml-to-json',
    'TOML to JSON',
    'TOML إلى JSON',
    'Convert TOML tables and values to JSON.',
    'حوّل جداول TOML وقيمها إلى JSON.',
    'Settings2'
  ),
  additionalTool(
    'json-to-toml',
    'JSON to TOML',
    'JSON إلى TOML',
    'Serialize a JSON object as TOML.',
    'سلسل كائن JSON إلى TOML.',
    'Settings2'
  ),
  additionalTool(
    'html-entity-encoder',
    'HTML Entity Encoder',
    'مشفّر كيانات HTML',
    'Escape HTML special characters.',
    'اهرب الأحرف الخاصة في HTML.',
    'Globe2'
  ),
  additionalTool(
    'html-entity-decoder',
    'HTML Entity Decoder',
    'فاكّ كيانات HTML',
    'Decode common and numeric HTML entities.',
    'فك ترميز كيانات HTML الشائعة والرقمية.',
    'Globe2'
  ),
  additionalTool(
    'url-query-builder',
    'URL Query Builder',
    'باني استعلام URL',
    'Build encoded query strings from named values.',
    'أنشئ سلاسل استعلام مشفرة.',
    'Link'
  ),
  additionalTool(
    'url-query-parser',
    'URL Query Parser',
    'محلل استعلام URL',
    'Parse query strings into named values.',
    'حلّل سلاسل الاستعلام إلى قيم.',
    'Unlink'
  ),
  additionalTool(
    'base32-encoder',
    'Base32 Encoder',
    'مشفّر Base32',
    'Encode text with the Base32 alphabet.',
    'شفّر النص باستخدام Base32.',
    'Binary'
  ),
  additionalTool(
    'base32-decoder',
    'Base32 Decoder',
    'فاكّ Base32',
    'Decode Base32 text locally.',
    'فك ترميز Base32 محلياً.',
    'FileKey2'
  ),
  additionalTool(
    'hex-encoder',
    'Hex Encoder',
    'مشفّر Hex',
    'Encode text as hexadecimal bytes.',
    'شفّر النص كبايتات سداسية.',
    'Binary'
  ),
  additionalTool(
    'hex-decoder',
    'Hex Decoder',
    'فاكّ Hex',
    'Decode hexadecimal bytes to text.',
    'فك ترميز البايتات السداسية إلى نص.',
    'FileKey2'
  ),
  additionalTool(
    'base64url-encoder',
    'Base64URL Encoder',
    'مشفّر Base64URL',
    'Encode text using URL-safe Base64.',
    'شفّر النص باستخدام Base64 الآمن للروابط.',
    'Binary'
  ),
  additionalTool(
    'base64url-decoder',
    'Base64URL Decoder',
    'فاكّ Base64URL',
    'Decode URL-safe Base64 text.',
    'فك ترميز Base64 الآمن للروابط.',
    'FileKey2'
  ),
  additionalTool(
    'unicode-escape',
    'Unicode Escape',
    'تهريب Unicode',
    'Convert characters to Unicode escape sequences.',
    'حوّل الأحرف إلى تسلسلات تهريب Unicode.',
    'Code2'
  ),
  additionalTool(
    'unicode-unescape',
    'Unicode Unescape',
    'فك Unicode',
    'Decode Unicode escape sequences.',
    'فك ترميز تسلسلات تهريب Unicode.',
    'Code2'
  ),
  additionalTool(
    'regex-replace',
    'Regex Replace',
    'استبدال Regex',
    'Replace regular-expression matches with safe output.',
    'استبدل نتائج التعبير النمطي بمخرجات آمنة.',
    'Regex'
  ),
  additionalTool(
    'semver-compare',
    'SemVer Compare',
    'مقارنة SemVer',
    'Compare semantic version strings.',
    'قارن سلاسل الإصدارات الدلالية.',
    'GitCompare'
  ),
  additionalTool(
    'file-size-converter',
    'File Size Converter',
    'محوّل حجم الملفات',
    'Convert byte counts across storage units.',
    'حوّل أعداد البايتات بين وحدات التخزين.',
    'HardDrive'
  ),
  additionalTool(
    'duration-formatter',
    'Duration Formatter',
    'منسّق المدة',
    'Format milliseconds into readable duration units.',
    'نسق المللي ثانية إلى وحدات مدة مقروءة.',
    'Clock3'
  ),
  additionalTool(
    'password-strength',
    'Password Strength Estimator',
    'مقدّر قوة كلمة المرور',
    'Estimate local password entropy and weaknesses.',
    'قدّر إنتروبي كلمة المرور ونقاط ضعفها محلياً.',
    'ShieldCheck'
  ),
  additionalTool(
    'ulid-generator',
    'ULID Generator',
    'مولّد ULID',
    'Generate sortable, lexicographically safe ULIDs.',
    'ولّد معرّفات ULID قابلة للترتيب.',
    'Fingerprint'
  ),
  additionalTool(
    'hmac-sha256',
    'HMAC SHA-256',
    'HMAC SHA-256',
    'Calculate an HMAC using the Web Crypto API.',
    'احسب HMAC باستخدام واجهة Web Crypto.',
    'KeyRound'
  ),
  additionalTool(
    'crc32-generator',
    'CRC32 Generator',
    'مولّد CRC32',
    'Calculate a CRC-32 checksum locally.',
    'احسب مجموع التحقق CRC-32 محلياً.',
    'Hash'
  ),
  additionalTool(
    'url-slug',
    'URL Slug Generator',
    'مولّد Slug URL',
    'Create clean URL-safe slugs.',
    'أنشئ معرّفات slug نظيفة وآمنة للروابط.',
    'Link'
  ),
  additionalTool(
    'markdown-slug',
    'Markdown Heading Slug',
    'Slug عنوان Markdown',
    'Create GitHub-style heading anchors.',
    'أنشئ مراسي عناوين بنمط GitHub.',
    'Hash'
  ),
  additionalTool(
    'git-command-builder',
    'Git Command Builder',
    'باني أوامر Git',
    'Build common Git commands from structured options.',
    'أنشئ أوامر Git شائعة من خيارات منظمة.',
    'GitCommitHorizontal',
    'workspace'
  ),
  additionalTool(
    'environment-diff',
    'Environment Diff',
    'فرق متغيرات البيئة',
    'Compare two .env files and classify changes.',
    'قارن ملفَّي .env وصنّف التغييرات.',
    'FileKey',
    'workspace'
  ),
  additionalTool(
    'http-method-reference',
    'HTTP Method Reference',
    'مرجع طرق HTTP',
    'Review HTTP method safety and idempotency.',
    'راجع أمان/idempotency طرق HTTP.',
    'CircleDot'
  ),
  additionalTool(
    'mime-type-reference',
    'MIME Type Reference',
    'مرجع أنواع MIME',
    'Look up common MIME types by extension.',
    'ابحث عن أنواع MIME الشائعة حسب الامتداد.',
    'FileCode'
  ),
  additionalTool(
    'spdx-license-reference',
    'SPDX License Reference',
    'مرجع تراخيص SPDX',
    'Look up common SPDX license identifiers.',
    'ابحث عن معرّفات SPDX الشائعة.',
    'Scale',
    'security'
  ),
  additionalTool(
    'user-agent-parser',
    'User Agent Parser',
    'محلل User Agent',
    'Inspect browser, engine, OS, and device hints.',
    'افحص المتصفح والمحرك ونظام التشغيل والجهاز.',
    'MonitorSmartphone'
  ),
  additionalTool(
    'bookmarklet-builder',
    'Bookmarklet Builder',
    'باني Bookmarklet',
    'Create an encoded JavaScript bookmarklet.',
    'أنشئ bookmarklet JavaScript مشفراً.',
    'Bookmark'
  ),
  additionalTool(
    'duration-parser',
    'Duration Parser',
    'محلل المدة',
    'Parse durations such as 1h 30m into milliseconds.',
    'حلّل مدد مثل 1h 30m إلى مللي ثانية.',
    'Timer'
  ),
  additionalTool(
    'jsonl-to-json',
    'JSON Lines to JSON',
    'JSON Lines إلى JSON',
    'Parse newline-delimited JSON records into a JSON array.',
    'حوّل سجلات JSON المفصولة بأسطر إلى مصفوفة JSON.',
    'Braces'
  ),
  additionalTool(
    'json-to-jsonl',
    'JSON to JSON Lines',
    'JSON إلى JSON Lines',
    'Serialize a JSON array as newline-delimited JSON.',
    'سلسل مصفوفة JSON إلى JSON مفصول بأسطر.',
    'Braces'
  ),
  additionalTool(
    'json-string-escaper',
    'JSON String Escaper',
    'مشفّر نصوص JSON',
    'Escape JSON string content safely.',
    'اهرب محتوى نصوص JSON بأمان.',
    'Code2'
  ),
  additionalTool(
    'json-string-unescaper',
    'JSON String Unescaper',
    'فاكّ نصوص JSON',
    'Decode valid JSON string escape sequences.',
    'فك ترميز تسلسلات تهريب نصوص JSON الصالحة.',
    'Code2'
  ),
  additionalTool(
    'roman-numeral-converter',
    'Roman Numeral Converter',
    'محوّل الأرقام الرومانية',
    'Convert between Roman numerals and Arabic integers.',
    'حوّل بين الأرقام الرومانية والأعداد الصحيحة.',
    'Hash'
  ),
  additionalTool(
    'luhn-validator',
    'Luhn Validator',
    'مدقق Luhn',
    'Validate numeric identifiers with the Luhn checksum.',
    'تحقق من المعرّفات الرقمية بخوارزمية Luhn.',
    'ShieldCheck'
  ),
  additionalTool(
    'isbn-validator',
    'ISBN Validator',
    'مدقق ISBN',
    'Validate ISBN-10 and ISBN-13 checksums.',
    'تحقق من بصمة ISBN-10 وISBN-13.',
    'BookOpen'
  ),
  additionalTool(
    'ipv4-validator',
    'IPv4 Validator',
    'مدقق IPv4',
    'Validate and normalize IPv4 address octets.',
    'تحقق من عناوين IPv4 ووحّدها.',
    'Globe2'
  ),
  additionalTool(
    'mac-address-normalizer',
    'MAC Address Normalizer',
    'موحّد عناوين MAC',
    'Normalize MAC addresses to uppercase colon notation.',
    'وحّد عناوين MAC إلى صيغة نقطتين كبيرة.',
    'Binary'
  ),
  additionalTool(
    'unix-permissions-converter',
    'Unix Permissions Converter',
    'محوّل صلاحيات Unix',
    'Convert octal Unix permissions to symbolic mode.',
    'حوّل صلاحيات Unix الثنائية إلى الوضع الرمزي.',
    'Shield'
  ),
  additionalTool(
    'text-redactor',
    'Sensitive Text Redactor',
    'مُنقّي النصوص الحساسة',
    'Redact common credentials and contact values locally.',
    'نظّف بيانات الاعتماد وجهات الاتصال الشائعة محلياً.',
    'ShieldAlert'
  )
];

export const tools = [...primaryTools, ...additionalTools];

export const toolById = new Map(tools.map((tool) => [tool.id, tool]));

export const categories = [
  {
    id: 'code',
    label: 'Code Intelligence',
    labelAr: 'ذكاء الكود',
    icon: 'Code2',
    description: 'Format, transform, inspect, and understand code.',
    descriptionAr: 'نسّق код وحوّله وافحصه وافهمه.'
  },
  {
    id: 'github',
    label: 'GitHub Intelligence',
    labelAr: 'ذكاء GitHub',
    icon: 'Github',
    description: 'Explore public repositories with real GitHub data.',
    descriptionAr: 'استكشف المستودعات العامة ببيانات GitHub حقيقية.'
  },
  {
    id: 'packages',
    label: 'Package Intelligence',
    labelAr: 'ذكاء الحزم',
    icon: 'Package',
    description: 'Inspect packages, versions, licenses, and downloads.',
    descriptionAr: 'افحص الحزم والإصدارات والتراخيص والتنزيلات.'
  },
  {
    id: 'apis',
    label: 'API Studio',
    labelAr: 'استوديو API',
    icon: 'Send',
    description: 'Build, send, and understand HTTP requests.',
    descriptionAr: 'أنشئ طلبات HTTP وأرسلها وافهمها.'
  },
  {
    id: 'security',
    label: 'Security Center',
    labelAr: 'مركز الأمان',
    icon: 'ShieldCheck',
    description: 'Review dependencies, secrets, and headers.',
    descriptionAr: 'راجع الاعتماديات والأسرار ورؤوس الأمان.'
  },
  {
    id: 'design',
    label: 'Design Studio',
    labelAr: 'استوديو التصميم',
    icon: 'Palette',
    description: 'Create accessible colors, CSS, and SVG.',
    descriptionAr: 'أنشئ ألواناً وCSS وSVG يمكن الوصول إليها.'
  },
  {
    id: 'ai',
    label: 'AI Developer Lab',
    labelAr: 'مختبر الذكاء الاصطناعي',
    icon: 'Brain',
    description: 'Optional AI assistance through a provider adapter.',
    descriptionAr: 'مساعدة ذكاء اصطناعي اختيارية عبر محول مزود.'
  },
  {
    id: 'extensions',
    label: 'Extension Hub',
    labelAr: 'مركز الإضافات',
    icon: 'Blocks',
    description: 'Find lightweight extensions for your editor.',
    descriptionAr: 'اكتشف إضافات خفيفة لمحررك.'
  },
  {
    id: 'workspace',
    label: 'Project Workspace',
    labelAr: 'مساحة المشروع',
    icon: 'LayoutDashboard',
    description: 'Local-first notes, snippets, and project helpers.',
    descriptionAr: 'ملاحظات ومقتطفات وأدوات مشاريع تعالج محلياً أولاً.'
  },
  {
    id: 'opensource',
    label: 'Open Source Hub',
    labelAr: 'مركز المصادر المفتوحة',
    icon: 'HeartHandshake',
    description: 'Discover ways to contribute to open source.',
    descriptionAr: 'اكتشف طرق المساهمة في المصادر المفتوحة.'
  }
] as const;

export const featuredTools = tools.filter((tool) => tool.featured);
export const latestTools = tools.slice(-8).reverse();
