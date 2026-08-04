import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/60 rounded-xl p-3.5 mb-6 flex items-start space-x-3 text-amber-900 dark:text-amber-200 text-xs shadow-xs">
      <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div className="leading-relaxed">
        <span className="font-bold">Medical AI Disclaimer:</span> VitalFlow AI is an educational healthcare intelligence platform designed for wellness guidance and patient monitoring support. AI insights and reports do not constitute a formal medical diagnosis or prescription. Always consult a qualified physician for clinical decision-making. In case of emergency, immediately contact local emergency services.
      </div>
    </div>
  );
};
