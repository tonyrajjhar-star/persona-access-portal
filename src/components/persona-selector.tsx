import { useState } from "react";
import { Check, ChevronDown, Search, UsersRound, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type PersonaSelectorProps = {
  options: readonly string[];
  selected: readonly string[];
  onToggle: (profile: string) => void;
  onClear: () => void;
};

export function PersonaSelector({ options, selected, onToggle, onClear }: PersonaSelectorProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const filtered = options.filter(profile => profile.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="persona-selector">
    <Popover open={open} onOpenChange={value => { setOpen(value); if (!value) setQuery(""); }}>
      <PopoverTrigger asChild><button type="button" className={`persona-trigger${selected.length ? " has-selection" : ""}`} aria-label="Select persona profiles">
        <UsersRound size={21}/><span>{selected.length ? `${selected.length} profile${selected.length === 1 ? "" : "s"} selected` : "Choose your profiles"}</span><ChevronDown size={18}/>
      </button></PopoverTrigger>
      <PopoverContent align="start" className="persona-popover" aria-label="Persona profiles">
        <div className="profile-search"><Search size={17}/><input aria-label="Search profiles" placeholder="Search profiles…" value={query} onChange={event => setQuery(event.target.value)}/></div>
        <div className="profile-list" role="group" aria-label="Available profiles">
          {filtered.map(profile => <label key={profile} className="profile-list-option"><input type="checkbox" checked={selected.includes(profile)} onChange={() => onToggle(profile)} /><span>{profile}</span><span className="list-check" aria-hidden="true">{selected.includes(profile) && <Check size={13}/>}</span></label>)}
          {!filtered.length && <p className="profile-empty" role="status">No profiles match your search.</p>}
        </div>
        <div className="profile-list-footer"><span>{selected.length} selected · {options.length} available</span><button type="button" onClick={() => setOpen(false)}>Done <Check size={13}/></button></div>
      </PopoverContent>
    </Popover>
    {selected.length > 0 && <div className="selected-profiles" aria-label="Selected profiles">{selected.map(profile => <span className="profile-chip" key={profile}><span>{profile}</span><button type="button" aria-label={`Remove ${profile} profile`} onClick={() => onToggle(profile)}><X size={12}/></button></span>)}<button type="button" className="clear-profiles" onClick={onClear}>Clear all</button></div>}
    <p className="persona-guidance" aria-live="polite">{selected.length ? <><Check size={13}/>Your persona is ready. Enter your credentials below.</> : <><LockIcon/>Select at least one profile to unlock sign-in.</>}</p>
  </div>;
}

function LockIcon() { return <span className="guidance-dot" aria-hidden="true"/>; }