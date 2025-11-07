import fs from 'fs';
import path from 'path';

const mqlFiles = {
  'ICT_CRT_Gold_EA.mq5': '../ICT_CRT_Gold_EA.mq5',
  'Include/ICT_Functions.mqh': '../Include/ICT_Functions.mqh',
  'Include/CRT_Functions.mqh': '../Include/CRT_Functions.mqh',
  'Include/RiskManagement.mqh': '../Include/RiskManagement.mqh',
  'Include/SignalManager.mqh': '../Include/SignalManager.mqh',
  'Include/NotificationManager.mqh': '../Include/NotificationManager.mqh',
  'Indicators/ICT_CRT_Dashboard.mq5': '../Indicators/ICT_CRT_Dashboard.mq5'
};

export default function handler(req, res) {
  const { name } = req.query;

  if (!name || !mqlFiles[name]) {
    return res.status(404).json({ error: 'File not found' });
  }

  try {
    const filePath = path.join(process.cwd(), mqlFiles[name]);
    const content = fs.readFileSync(filePath, 'utf8');
    res.status(200).json({ content });
  } catch (error) {
    res.status(500).json({ error: 'Error reading file' });
  }
}
