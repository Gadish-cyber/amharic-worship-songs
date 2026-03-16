import { useSettings } from "@/hooks/useSettings";
import { Moon, Sun, Type, Gauge, Info, Shield } from "lucide-react";

export default function SettingsPage() {
  const { settings, update } = useSettings();

  return (
    <div className="safe-bottom min-h-screen bg-background px-4 pt-6">
      <h1 className="mb-6 font-ethiopic-display text-2xl font-bold text-foreground">ቅንብር</h1>

      <div className="space-y-3">
        {/* Dark Mode */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            {settings.darkMode ? <Moon size={18} className="text-primary" /> : <Sun size={18} className="text-primary" />}
            <span className="font-ethiopic text-sm font-medium text-foreground">
              {settings.darkMode ? "ጨለማ ሁነታ" : "ብሩህ ሁነታ"}
            </span>
          </div>
          <button
            onClick={() => update({ darkMode: !settings.darkMode })}
            className={`relative h-7 w-12 rounded-full transition-colors ${
              settings.darkMode ? "bg-primary" : "bg-muted"
            }`}
          >
            <div
              className={`absolute top-0.5 h-6 w-6 rounded-full bg-card shadow transition-transform ${
                settings.darkMode ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {/* Font Size */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-card">
          <div className="mb-3 flex items-center gap-3">
            <Type size={18} className="text-primary" />
            <span className="font-ethiopic text-sm font-medium text-foreground">
              የፊደል መጠን: {settings.fontSize}px
            </span>
          </div>
          <input
            type="range"
            min={14}
            max={40}
            value={settings.fontSize}
            onChange={(e) => update({ fontSize: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </div>

        {/* Auto-scroll Speed */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-card">
          <div className="mb-3 flex items-center gap-3">
            <Gauge size={18} className="text-primary" />
            <span className="font-ethiopic text-sm font-medium text-foreground">
              የሩጫ ፍጥነት: {settings.autoScrollSpeed.toFixed(1)}x
            </span>
          </div>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={settings.autoScrollSpeed}
            onChange={(e) => update({ autoScrollSpeed: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </div>

        {/* Info */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <Info size={18} className="text-primary" />
            <div>
              <p className="font-ethiopic text-sm font-medium text-foreground">ስለ መተግበሪያው</p>
              <p className="font-ethiopic text-xs text-muted-foreground">Amharic Gospel Lyrics v1.0</p>
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-card">
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-primary" />
            <div>
              <p className="font-ethiopic text-sm font-medium text-foreground">የግላዊነት ፖሊሲ</p>
              <p className="font-ethiopic text-xs text-muted-foreground">
                ይህ መተግበሪያ ምንም የግል መረጃ አይሰበስብም።
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
