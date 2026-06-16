import React, { useState } from 'react';
import { Key, Info, Check, AppWindow, FileCode, GraduationCap } from 'lucide-react';
import { LocalStorageService } from '../services/LocalStorageService';

interface SettingsProps {
  onApiKeyChange: (key: string) => void;
}

export default function Settings({ onApiKeyChange }: SettingsProps) {
  const [apiKeyInput, setApiKeyInput] = useState(() => LocalStorageService.getApiKey());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    LocalStorageService.saveApiKey(apiKeyInput);
    onApiKeyChange(apiKeyInput);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleClear = () => {
    setApiKeyInput('');
    LocalStorageService.saveApiKey('');
    onApiKeyChange('');
  };

  const sampleAppSettings = `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "WeatherSettings": {
    "OpenWeatherMapApiKey": "${apiKeyInput || "YOUR_OPENWEATHERMAP_API_KEY"}",
    "UnitSystem": "Metric",
    "CacheDurationMinutes": 10
  },
  "AllowedHosts": "*"
}`;

  return (
    <div id="settings-page" className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
          <Key className="text-sky-505" size={24} />
          Configuration & Credentials
        </h2>
        <p className="text-sm text-slate-505 dark:text-slate-400 mt-1">
          Customize third-party connections and configure backend integration parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* API Key management Card */}
        <div className="md:col-span-7 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 p-6 rounded-3xl backdrop-blur-xl shadow-lg space-y-5">
          <h3 className="text-md font-bold text-slate-800 dark:text-slate-150 flex items-center gap-2">
            <AppWindow size={18} className="text-indigo-500" />
            OpenWeatherMap Access Key
          </h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                This dashboard retrieves real-time weather details and hourly forecasts using the 
                <strong> OpenWeatherMap API</strong>. Input your free API token below. No secret parameters are exposed.
              </p>
              
              <div className="relative flex items-center">
                <input
                  id="api-key-input"
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Enter your OpenWeatherMap API Key (e.g. 48f9bc...)"
                  className="w-full pl-4 pr-10 py-3 bg-white/10 dark:bg-slate-950/45 dark:text-white border border-slate-350/50 dark:border-slate-700/60 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/55 text-xs font-mono"
                />
                <Key className="absolute right-3.5 text-slate-400" size={15} />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              {apiKeyInput && (
                <button
                  id="clear-api-key-btn"
                  type="button"
                  onClick={handleClear}
                  className="px-4 py-2 border border-slate-205 dark:border-slate-700/60 text-slate-600 dark:text-slate-350 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/40 dark:hover:bg-slate-850 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Clear Key
                </button>
              )}
              
              <button
                id="save-api-key-btn"
                type="submit"
                className="px-5 py-2 inline-flex items-center gap-2 border border-sky-450 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-transform hover:scale-[1.01]"
              >
                {savedSuccess ? (
                  <>
                    <Check size={14} className="text-emerald-350" />
                    Saved!
                  </>
                ) : (
                  'Save Configuration'
                )}
              </button>
            </div>
          </form>

          {savedSuccess && (
            <div className="bg-emerald-500/10 border border-emerald-500/25 p-3.5 rounded-xl text-emerald-700 dark:text-emerald-400 text-xs font-semibold animate-fade-in">
              🎉 API key saved! Subsequent lookups will automatically use real, live OpenWeatherMap queries instead of the sandbox simulator.
            </div>
          )}

          {/* Setup tutorial box */}
          <div className="border-t border-slate-200/50 dark:border-slate-850 pt-5 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1.5">
              <GraduationCap size={15} />
              How to get a Free Key
            </h4>
            <ol className="text-xs text-slate-500 dark:text-slate-400 space-y-2 list-decimal pl-4 leading-relaxed font-sans">
              <li>
                Navigate to the <a href="https://openweathermap.org/" target="_blank" rel="noreferrer" className="text-sky-500 underline hover:text-sky-600">OpenWeatherMap Website</a>.
              </li>
              <li>
                Register for a new free account (takes about 30 seconds).
              </li>
              <li>
                Visit your Account Dashboard and click on the <strong>"API Keys"</strong> tab.
              </li>
              <li>
                Create a default Key named "AuraWeather", copy it, and paste it here!
              </li>
            </ol>
            <div className="bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-xl text-[11px] leading-relaxed text-amber-700 dark:text-amber-400 flex gap-2">
              <Info size={16} className="shrink-0 mt-0.5" />
              <span>
                Note: Newly generated OpenWeatherMap keys take 15 - 30 minutes to activate on their servers before accepting requests.
              </span>
            </div>
          </div>

        </div>

        {/* C# .NET AppSettings configuration panel */}
        <div className="md:col-span-5 bg-white/70 dark:bg-slate-900/35 border border-white/50 dark:border-slate-800/40 p-6 rounded-3xl backdrop-blur-xl shadow-lg space-y-3.5 flex flex-col justify-between">
          <div>
            <h3 className="text-md font-bold text-slate-800 dark:text-slate-150 flex items-center gap-2">
              <FileCode size={18} className="text-sky-500" />
              Dotnet Configuration Reference
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2">
              Below is a professional sample of `appsettings.json` demonstrating how to persist the database keys or weather service parameters safely in a structured .NET / C# Web API project.
            </p>
          </div>

          <div className="relative">
            <label htmlFor="appsettings-textarea" className="sr-only">Appsettings Sample Config</label>
            <textarea
              id="appsettings-textarea"
              readOnly
              value={sampleAppSettings}
              className="w-full h-56 p-3.5 bg-slate-950 text-emerald-400 font-mono text-[10px] rounded-xl border border-slate-800 outline-none resize-none shadow-inner"
            />
            <span className="absolute right-3.5 top-3.5 text-[9px] font-mono font-bold tracking-wider uppercase text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
              appsettings.json
            </span>
          </div>

          <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed font-sans">
            🛡️ Guard your keys: Never commit active OpenWeatherMap keys or databases passwords to source control like GitHub. Maintain variables via cloud secrets in production.
          </p>
        </div>

      </div>

    </div>
  );
}
