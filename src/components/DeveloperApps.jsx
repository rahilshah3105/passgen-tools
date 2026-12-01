import {
  ExternalLink,
  ClipboardList,
  Type,
  KeyRound,
  Newspaper,
  Code,
  Users,
  Image as ImageIcon,
  Briefcase,
  Wallet,
  Building2,
} from 'lucide-react';
import { getAllApps } from '../mint-ui/all-apps';
import './ToolPage.css';

const ICONS = {
  code: <Code size={22} className="text-blue-400" />,
  password: <KeyRound size={22} className="text-emerald-400" />,
  tasks: <ClipboardList size={22} className="text-indigo-400" />,
  text: <Type size={22} className="text-purple-400" />,
  instagram: <Users size={22} className="text-pink-400" />,
  news: <Newspaper size={22} className="text-amber-400" />,
  image: <ImageIcon size={22} className="text-cyan-400" />,
  portfolio: <Briefcase size={22} className="text-blue-400" />,
  chintamani: <Users size={22} className="text-teal-400" />,
  salary: <Wallet size={22} className="text-sky-400" />,
  shree: <Building2 size={22} className="text-yellow-500" />,
};

const APPS = getAllApps().map((app) => ({
  ...app,
  icon: ICONS[app.iconKey] || <ExternalLink size={22} className="text-blue-400" />,
}));

export default function DeveloperApps() {
  return (
    <div className="tool-page">
      <header className="tool-header">
        <div>
          <h2 style={{ color: "#E4AE90" }}>All Projects</h2>
          <p style={{ color: "#E4AE90" }}>Every active project in the workspace. Local links open the running dev servers; deployed links open the live sites.</p>
        </div>
      </header>

      <div className="custom-scrollbar">
        <div className="developer-app-grid" style={{ marginTop: '5px' }}>
          {APPS.map((app, idx) => (
            <a
              key={idx}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="developer-app-card"
            >
              <div className="developer-app-card-header">
                <div className="developer-app-card-header-left">
                  <div className="app-card-icon-wrapper">
                    {app.icon}
                  </div>
                  <div className="developer-app-card-title-group">
                    <span className="app-card-tag">
                      {app.tag}
                    </span>
                    <h3 className="developer-app-card-title">
                      {app.title}
                    </h3>
                  </div>
                </div>
                <ExternalLink size={16} className="developer-app-card-icon" />
              </div>

              <p className="developer-app-card-description">
                {app.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
