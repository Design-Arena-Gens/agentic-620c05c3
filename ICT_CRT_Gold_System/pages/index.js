import { useState } from 'react';
import Head from 'next/head';

const mqlFiles = {
  'ICT_CRT_Gold_EA.mq5': 'Main Expert Advisor',
  'Include/ICT_Functions.mqh': 'ICT Logic',
  'Include/CRT_Functions.mqh': 'CRT Logic',
  'Include/RiskManagement.mqh': 'Risk & Money Management',
  'Include/SignalManager.mqh': 'Signal Detection & Management',
  'Include/NotificationManager.mqh': 'Alerts & Notifications',
  'Indicators/ICT_CRT_Dashboard.mq5': 'Visual Dashboard'
};

export default function Home() {
  const [selectedFile, setSelectedFile] = useState('ICT_CRT_Gold_EA.mq5');
  const [fileContent, setFileContent] = useState('');

  const loadFileContent = async (filename) => {
    try {
      const response = await fetch(`/api/file?name=${encodeURIComponent(filename)}`);
      const data = await response.json();
      setFileContent(data.content);
      setSelectedFile(filename);
    } catch (error) {
      console.error('Error loading file:', error);
    }
  };

  return (
    <div style={styles.container}>
      <Head>
        <title>ICT & CRT Gold Trading System - MQL5</title>
        <meta name="description" content="ICT & CRT Combined Trading Strategy for Gold" />
      </Head>

      <header style={styles.header}>
        <h1 style={styles.title}>📈 ICT & CRT Gold Trading System</h1>
        <p style={styles.subtitle}>Stratégie de Trading Combinée pour l'Or (XAUUSD)</p>
      </header>

      <main style={styles.main}>
        <div style={styles.content}>
          <aside style={styles.sidebar}>
            <h2 style={styles.sidebarTitle}>📁 Fichiers MQL5</h2>
            <nav style={styles.nav}>
              {Object.entries(mqlFiles).map(([filename, description]) => (
                <button
                  key={filename}
                  style={{
                    ...styles.navButton,
                    ...(selectedFile === filename ? styles.navButtonActive : {})
                  }}
                  onClick={() => loadFileContent(filename)}
                >
                  <div style={styles.navButtonText}>
                    <strong>{filename.split('/').pop()}</strong>
                    <small style={styles.navButtonDesc}>{description}</small>
                  </div>
                </button>
              ))}
            </nav>
          </aside>

          <section style={styles.codeSection}>
            <div style={styles.codeHeader}>
              <h3 style={styles.codeTitle}>{selectedFile}</h3>
              <span style={styles.codeBadge}>MQL5</span>
            </div>
            <div style={styles.codeViewer}>
              <div style={styles.features}>
                <h3 style={styles.featuresTitle}>🎯 Fonctionnalités Principales</h3>

                <div style={styles.featureSection}>
                  <h4 style={styles.featureSectionTitle}>📊 Stratégie ICT</h4>
                  <ul style={styles.featureList}>
                    <li>✅ Order Blocks - Blocs d'ordres institutionnels</li>
                    <li>✅ Fair Value Gaps (FVG) - Écarts de valeur équitable</li>
                    <li>✅ Break of Structure (BOS) - Cassure de structure</li>
                    <li>✅ Liquidity Grabs - Capture de liquidité</li>
                    <li>✅ Market Structure Analysis - Higher Highs/Lower Lows</li>
                  </ul>
                </div>

                <div style={styles.featureSection}>
                  <h4 style={styles.featureSectionTitle}>📈 Stratégie CRT</h4>
                  <ul style={styles.featureList}>
                    <li>✅ Supply/Demand Zones - Zones d'offre et de demande</li>
                    <li>✅ Trendline Breaks - Cassures de lignes de tendance</li>
                    <li>✅ Volume Profile - POC, HVN, LVN</li>
                    <li>✅ Consolidation Detection - Détection des ranges</li>
                    <li>✅ Trend Analysis - Analyse multi-critères</li>
                  </ul>
                </div>

                <div style={styles.featureSection}>
                  <h4 style={styles.featureSectionTitle}>🛡️ Gestion des Risques</h4>
                  <ul style={styles.featureList}>
                    <li>✅ Auto Lot Sizing - Calcul automatique des lots</li>
                    <li>✅ Risk Percentage - Risque en % du capital</li>
                    <li>✅ Trailing Stop - Stop suiveur intelligent</li>
                    <li>✅ Max Drawdown Protection - Protection DD</li>
                    <li>✅ Daily Trade Limit - Limite quotidienne</li>
                  </ul>
                </div>

                <div style={styles.featureSection}>
                  <h4 style={styles.featureSectionTitle}>📱 Notifications</h4>
                  <ul style={styles.featureList}>
                    <li>✅ Push Notifications - Alertes mobiles</li>
                    <li>✅ Email Alerts - Notifications email</li>
                    <li>✅ Sound Alerts - Alertes sonores</li>
                    <li>✅ Trade Notifications - Confirmations de trades</li>
                  </ul>
                </div>

                <div style={styles.installSection}>
                  <h3 style={styles.installTitle}>📥 Installation</h3>
                  <ol style={styles.installList}>
                    <li>Téléchargez tous les fichiers du système</li>
                    <li>Copiez le dossier dans MetaTrader 5/MQL5/Experts/</li>
                    <li>Ouvrez MetaEditor et compilez ICT_CRT_Gold_EA.mq5</li>
                    <li>Compilez également ICT_CRT_Dashboard.mq5</li>
                    <li>Ajoutez l'EA sur un graphique XAUUSD</li>
                    <li>Configurez vos paramètres de risque</li>
                  </ol>
                </div>

                <div style={styles.configSection}>
                  <h3 style={styles.configTitle}>⚙️ Configuration Recommandée</h3>
                  <pre style={styles.configCode}>
{`Symbol: XAUUSD (Gold)
Timeframe: H1
Lot Size: 0.01 (Auto)
Risk Percent: 2%
Stop Loss: 500 points
Take Profit: 1000 points
Trailing Stop: 300 points
Max Daily Trades: 5
Max Drawdown: 10%`}
                  </pre>
                </div>

                <div style={styles.warningSection}>
                  <h3 style={styles.warningTitle}>⚠️ Important</h3>
                  <p style={styles.warningText}>
                    Ce système est fourni à des fins éducatives. Le trading comporte des risques importants.
                    Testez d'abord sur compte démo avant d'utiliser de l'argent réel. Ne tradez qu'avec
                    de l'argent que vous pouvez vous permettre de perdre.
                  </p>
                </div>

                <div style={styles.structureSection}>
                  <h3 style={styles.structureTitle}>📂 Structure du Projet</h3>
                  <pre style={styles.structureCode}>
{`ICT_CRT_Gold_System/
├── ICT_CRT_Gold_EA.mq5          # EA Principal
├── Include/
│   ├── ICT_Functions.mqh        # Logique ICT
│   ├── CRT_Functions.mqh        # Logique CRT
│   ├── RiskManagement.mqh       # Gestion risques
│   ├── SignalManager.mqh        # Gestion signaux
│   └── NotificationManager.mqh  # Notifications
└── Indicators/
    └── ICT_CRT_Dashboard.mq5    # Dashboard visuel`}
                  </pre>
                </div>

                <div style={styles.nextStepsSection}>
                  <h3 style={styles.nextStepsTitle}>🚀 Prochaines Étapes</h3>
                  <p style={styles.nextStepsText}>
                    Prêt à ajouter plus de conditions et stratégies ?
                    Envoyez la partie 2 pour continuer le développement :
                  </p>
                  <ul style={styles.featureList}>
                    <li>📊 Partie 2: Conditions ICT avancées</li>
                    <li>📈 Partie 3: Conditions CRT avancées</li>
                    <li>🎯 Partie 4: Filtres et optimisations</li>
                    <li>⚡ Partie 5: Stratégies premium</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer style={styles.footer}>
        <p>ICT & CRT Gold Trading System v1.0 | MQL5 Expert Advisor | 2025</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0d1117',
    color: '#c9d1d9',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    background: 'linear-gradient(135deg, #1a1f2e 0%, #2d3748 100%)',
    padding: '2rem',
    borderBottom: '3px solid #30363d',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: 0,
    color: '#58a6ff',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#8b949e',
    marginTop: '0.5rem',
  },
  main: {
    padding: '0',
  },
  content: {
    display: 'flex',
    minHeight: 'calc(100vh - 200px)',
  },
  sidebar: {
    width: '300px',
    backgroundColor: '#161b22',
    borderRight: '1px solid #30363d',
    padding: '1.5rem',
    overflowY: 'auto',
  },
  sidebarTitle: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    color: '#58a6ff',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  navButton: {
    background: '#21262d',
    border: '1px solid #30363d',
    borderRadius: '6px',
    padding: '0.75rem',
    color: '#c9d1d9',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  navButtonActive: {
    background: '#1f6feb',
    borderColor: '#1f6feb',
  },
  navButtonText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  navButtonDesc: {
    fontSize: '0.85rem',
    color: '#8b949e',
  },
  codeSection: {
    flex: 1,
    padding: '2rem',
    overflowY: 'auto',
  },
  codeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #30363d',
  },
  codeTitle: {
    fontSize: '1.5rem',
    margin: 0,
    color: '#58a6ff',
  },
  codeBadge: {
    background: '#238636',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.875rem',
    fontWeight: 'bold',
  },
  codeViewer: {
    backgroundColor: '#0d1117',
    borderRadius: '6px',
    border: '1px solid #30363d',
  },
  features: {
    padding: '2rem',
  },
  featuresTitle: {
    fontSize: '1.8rem',
    color: '#58a6ff',
    marginBottom: '1.5rem',
    borderBottom: '2px solid #30363d',
    paddingBottom: '0.5rem',
  },
  featureSection: {
    marginBottom: '2rem',
  },
  featureSectionTitle: {
    fontSize: '1.3rem',
    color: '#79c0ff',
    marginBottom: '0.75rem',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  installSection: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: '#161b22',
    borderRadius: '6px',
    border: '1px solid #30363d',
  },
  installTitle: {
    fontSize: '1.5rem',
    color: '#58a6ff',
    marginBottom: '1rem',
  },
  installList: {
    color: '#c9d1d9',
    lineHeight: '1.8',
  },
  configSection: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: '#161b22',
    borderRadius: '6px',
    border: '1px solid #30363d',
  },
  configTitle: {
    fontSize: '1.5rem',
    color: '#58a6ff',
    marginBottom: '1rem',
  },
  configCode: {
    background: '#0d1117',
    padding: '1rem',
    borderRadius: '4px',
    border: '1px solid #30363d',
    color: '#79c0ff',
    overflowX: 'auto',
  },
  warningSection: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: '#2d1a1a',
    borderRadius: '6px',
    border: '2px solid #da3633',
  },
  warningTitle: {
    fontSize: '1.5rem',
    color: '#f85149',
    marginBottom: '0.75rem',
  },
  warningText: {
    color: '#c9d1d9',
    lineHeight: '1.6',
  },
  structureSection: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: '#161b22',
    borderRadius: '6px',
    border: '1px solid #30363d',
  },
  structureTitle: {
    fontSize: '1.5rem',
    color: '#58a6ff',
    marginBottom: '1rem',
  },
  structureCode: {
    background: '#0d1117',
    padding: '1rem',
    borderRadius: '4px',
    border: '1px solid #30363d',
    color: '#79c0ff',
    overflowX: 'auto',
  },
  nextStepsSection: {
    marginTop: '2rem',
    padding: '1.5rem',
    background: 'linear-gradient(135deg, #1a2a1a 0%, #1a1a2a 100%)',
    borderRadius: '6px',
    border: '2px solid #238636',
  },
  nextStepsTitle: {
    fontSize: '1.5rem',
    color: '#7ee787',
    marginBottom: '0.75rem',
  },
  nextStepsText: {
    color: '#c9d1d9',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  footer: {
    background: '#161b22',
    borderTop: '1px solid #30363d',
    padding: '1.5rem',
    textAlign: 'center',
    color: '#8b949e',
  },
};
