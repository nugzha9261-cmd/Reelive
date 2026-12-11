import { Camera, Check, Dumbbell, Flame, Leaf, LockKeyhole, Sparkles, Video } from 'lucide-react';
import { IOSButton } from '@/components/ui/ios-button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { challengeProgress } from '@/lib/challenge-progress';
import { Journey, VideoClip } from '@/types/journey';

const missions = [
  { label: 'Clean meal', note: 'Fuel your day', icon: Leaf },
  { label: 'Workout', note: 'Move for yourself', icon: Dumbbell },
  { label: 'Full body', note: 'Capture your starting point', icon: Video },
];
const secret = 'Keep it secret until Day 60. Do the work in silence. Then share your transformation reel on social media—and let the reactions speak for themselves.';

interface Props {
  journey: Journey;
  clips: VideoClip[];
  kickoffOpen: boolean;
  onKickoffChange: (open: boolean) => void;
  onRecord: () => void;
  onCompile: () => void;
}

export function ChallengeHub({ journey, clips, kickoffOpen, onKickoffChange, onRecord, onCompile }: Props) {
  const progress = challengeProgress(journey.createdAt, clips.map(c => c.capturedAt));
  return <>
    <section aria-label="60-day challenge progress" className="space-y-5 mb-7">
      <div className="rounded-3xl border border-primary/20 bg-primary/5 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-widest text-primary">YOU VS. YOU</span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground"><Flame className="w-4 h-4 text-primary" />{progress.streak}-day streak</span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-2xl font-bold">Day {progress.day} <span className="text-base font-normal text-muted-foreground">of 60</span></h2>
          <span className="text-sm text-muted-foreground">{progress.recordedDays}/60 days recorded</span>
        </div>
        <div role="progressbar" aria-label="Days recorded" aria-valuenow={progress.recordedDays} aria-valuemin={0} aria-valuemax={60} className="h-2 overflow-hidden rounded-full bg-primary/10">
          <div className="h-full rounded-full bg-primary transition-all motion-reduce:transition-none" style={{ width: `${progress.percent}%` }} />
        </div>
        <p className="font-[Caveat,cursive] text-2xl leading-tight">Keep going in silence. Let your results make the noise.</p>
        <p className="text-sm text-muted-foreground">Don't forget to record cheat days and rest days—they're part of your journey too.</p>
        <button onClick={() => onKickoffChange(true)} className="flex items-center gap-2 text-xs font-medium text-primary"><LockKeyhole className="w-3 h-3" />Your secret mission</button>
      </div>
      {progress.ended ? <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
        <h3 className="font-bold">60 days. Your story to tell.</h3>
        <p className="text-sm text-muted-foreground">Look back at the moments you captured. Make your reel and share it when you're ready.</p>
        <IOSButton fullWidth onClick={onCompile} disabled={clips.length === 0}><Sparkles className="w-4 h-4" />Create my challenge reel</IOSButton>
      </div> : <div className="space-y-3">
        <div className="flex justify-between"><h3 className="font-semibold">Today's three proofs</h3><span className="text-sm text-muted-foreground">{progress.todayClips}/3 recorded</span></div>
        <p className="text-xs text-muted-foreground">Record in order: meal, workout, then full body. Each saved clip fills the next step.</p>
        <div className="grid grid-cols-3 gap-2">
          {missions.map(({ label, note, icon: Icon }, i) => {
            const done = i < progress.todayClips;
            return <button key={label} onClick={onRecord} disabled={done || i !== progress.todayClips} aria-label={done ? `${label} recorded` : `Record ${label.toLowerCase()}`} className="rounded-2xl border border-border bg-card p-3 text-left disabled:cursor-default enabled:hover:border-primary motion-safe:transition-colors">
              {done ? <Check className="w-5 h-5 text-primary mb-3" /> : <Icon className="w-5 h-5 text-primary mb-3" />}
              <span className="block text-sm font-semibold">{label}</span>
              <span className="block text-xs text-muted-foreground mt-1">{done ? 'Recorded' : note}</span>
            </button>;
          })}
        </div>
        {progress.todayClips === 3 && <p className="text-sm text-primary text-center">Today's proof is in. See you tomorrow.</p>}
      </div>}
    </section>
    <Dialog open={kickoffOpen} onOpenChange={onKickoffChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-sm rounded-3xl max-h-[85dvh] overflow-y-auto p-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary motion-safe:animate-in motion-safe:zoom-in"><Flame className="w-8 h-8" /></div>
        <span className="text-xs font-bold tracking-widest text-primary">YOU VS. YOU</span>
        <DialogTitle className="text-2xl leading-tight">60 days of silent work.</DialogTitle>
        <DialogDescription className="font-[Caveat,cursive] text-2xl leading-snug text-foreground/80">{secret}</DialogDescription>
        <div className="rounded-2xl bg-muted/50 p-4 space-y-3 text-left">
          {missions.map(({ label, icon: Icon }) => <div key={label} className="flex items-center gap-3 text-sm"><Icon className="w-4 h-4 text-primary" />{label}<Camera className="w-4 h-4 ml-auto text-muted-foreground" /></div>)}
        </div>
        <p className="text-xs text-muted-foreground">No perfect start needed. Just a few seconds of proof.</p>
        <p className="text-sm text-muted-foreground">Don't forget to record cheat days and rest days—they're part of your journey too.</p>
        <IOSButton fullWidth className="whitespace-normal text-sm" onClick={() => { onKickoffChange(false); onRecord(); }}>{progress.day === 1 ? 'Record Day 1 Clip Now' : `Record Day ${progress.day} Clip`}</IOSButton>
        <IOSButton fullWidth variant="ghost" onClick={() => onKickoffChange(false)}>I'm ready</IOSButton>
      </DialogContent>
    </Dialog>
  </>;
}