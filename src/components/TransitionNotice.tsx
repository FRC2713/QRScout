import { useState } from 'react';
import { useQRScoutState } from '../store/store';

export function TransitionNotice() {
  const [hidden, setHidden] = useState(false);
  const config = useQRScoutState(state => state.formData);
  if (hidden) return null;

  return (
    <aside
      aria-label="Community handoff"
      className="mx-auto my-2 max-w-3xl rounded-lg border border-slate-400 bg-slate-950 p-4 text-sm text-white"
    >
      <div className="flex items-center justify-between gap-4">
        <strong>Help maintain QRScout</strong>
        <button
          type="button"
          className="underline"
          onClick={() => setHidden(true)}
        >
          Dismiss
        </button>
      </div>
      <p className="my-2">
        Red Hawk Robotics is inviting other teams to lead QRScout. Before
        switching sites, save your configuration on each device. This file
        excludes match results. At the new site, choose Edit Config → Upload
        Config and test a scan.
      </p>
      <div className="flex flex-wrap gap-4 font-semibold text-teal-200 underline">
        <a
          download="QRScout_config.json"
          href={
            'data:application/json;charset=utf-8,' +
            encodeURIComponent(JSON.stringify(config))
          }
        >
          Download Config
        </a>
        <a
          href="https://github.com/FRC2713/QRScout/issues/new?title=Volunteer%20for%20QRScout"
          target="_blank"
          rel="noreferrer"
        >
          Volunteer on GitHub
        </a>
      </div>
    </aside>
  );
}
