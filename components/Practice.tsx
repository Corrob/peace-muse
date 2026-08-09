"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Wheel, { WheelItem } from "./Wheel";
import BreathEmber from "./BreathEmber";
import styles from "./Practice.module.css";
import {
  EMOTIONS,
  NEEDS,
  SAVOR_ACTIONS,
  TENDING_ACTIONS,
  readsAsNegation,
  EVAL_WORDS,
  OBSERVATION_CHIPS,
  DIRECTION_LABEL,
  TEMPER_ORDER,
  DISTANCE_CUES,
  NEED_PREMISE,
  distancedNeed,
  SOOTHE,
  SHADE_SOOTHE,
  FRIEND_PROMPT,
  FRIEND_TURN,
  CUES,
  lighten,
  getEmotion,
  getNeed,
  Action,
  Temper,
  INTENSITY_STATES,
  INTENSITY_SCALE,
  intensityState,
} from "@/lib/content";
import {
  actionPhrase,
  cueClause,
  needPhrase,
  observationClause,
} from "@/lib/phrasing";
import {
  loadLast,
  saveLast,
  markLastAnswered,
  logTurn,
  amendLastLog,
  icsFor,
  turnAsText,
  planText,
  LastTurn,
} from "@/lib/storage";

type Step =
  | "return"
  | "look"
  | "intensity"
  | "observation"
  | "let"
  | "distance"
  | "learn"
  | "soothe"
  | "love"
  | "savor"
  | "plan"
  | "now"
  | "close";
type Band = "high" | "mid" | "low";
type Weather = "lighter" | "same" | "heavier";

/**
 * The closing read is one item on the same five states as the opening one, so
 * lighter/same/heavier is a fact about the delta rather than a second question.
 * research.md §4 allows exactly one post item; asking both would be a scale.
 */
function weatherFor(start: number, end: number): Weather {
  if (end < start) return "lighter";
  if (end > start) return "heavier";
  return "same";
}

const EMO_ITEMS: WheelItem[] = EMOTIONS.map((e) => ({ key: e.key, name: e.name, color: e.color }));
const NEED_ITEMS: WheelItem[] = NEEDS.map((n) => ({ key: n.key, name: n.name, color: n.color }));

const PHASES = ["Look", "Let", "Learn", "Love"];
function phaseIndex(step: Step): number {
  if (step === "look" || step === "intensity" || step === "observation") return 0;
  if (step === "let") return 1;
  if (step === "distance" || step === "learn") return 2;
  if (step === "soothe" || step === "love" || step === "savor") return 3;
  if (step === "plan" || step === "now" || step === "close") return 4;
  return -1;
}

/**
 * Split a run of sentence fragments into whitespace-delimited words, keeping
 * track of which words came out of a highlighted slot. Punctuation stays
 * attached to the word it follows, so a comma can never start a line.
 */
function tokenize(parts: { t: string; slot?: boolean }[]): { text: string; slot: boolean }[] {
  const out: { text: string; slot: boolean }[] = [];
  let text = "";
  let slot = false;
  let open = false;
  for (const part of parts) {
    for (const ch of part.t) {
      if (/\s/.test(ch)) {
        if (open) out.push({ text, slot });
        text = "";
        open = false;
        continue;
      }
      if (!open) {
        slot = !!part.slot;
        open = true;
      } else if (part.slot && /[\p{L}\p{N}]/u.test(ch)) {
        // a word that starts on plain text but runs into slot text
        slot = true;
      }
      text += ch;
    }
  }
  if (open) out.push({ text, slot });
  return out;
}

/** Single-line fields should advance on Enter, the way any form does. */
function onEnter(run: () => void) {
  return (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    }
  };
}

/**
 * Hand a file to the OS with no server in it: a blob, clicked, then released.
 * Revoked on a later tick — Safari hasn't finished with the URL when click()
 * returns.
 */
function download(filename: string, mime: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function prefersReduced(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Practice() {
  const [step, setStep] = useState<Step>("look");
  const [emotionKey, setEmotionKey] = useState<string | null>(null);
  const [specific, setSpecific] = useState<string | null>(null);
  const [intensity, setIntensity] = useState(3);
  const [band, setBand] = useState<Band>("mid");
  const [obs, setObs] = useState("");
  const [obsSkipped, setObsSkipped] = useState(false);
  const [obsAfterLet, setObsAfterLet] = useState(false);
  const [needKey, setNeedKey] = useState<string | null>(null);
  const [needSpecific, setNeedSpecific] = useState<string | null>(null);
  const [chosen, setChosen] = useState<Action | null>(null);
  const [own, setOwn] = useState(false);
  const [custom, setCustom] = useState("");
  const [cue, setCue] = useState("");
  const [intensityEnd, setIntensityEnd] = useState<number | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [prev, setPrev] = useState<LastTurn | null>(null);
  const [returnMsg, setReturnMsg] = useState("");
  const startedAt = useRef(Date.now());
  const usedFriendDoor = useRef(false);
  const unmeetableDoor = useRef(false);
  // Sticky for the whole visit: a turn that began from a check-in is a different
  // kind of turn, and stays one after "begin a new turn" resets everything else.
  const revisit = useRef(false);

  const emotion = getEmotion(emotionKey);
  const need = getNeed(needKey);

  // On mount, surface a prior turn (accountability loop) — but only if its
  // check-in hasn't been dealt with yet. One ask per plan.
  useEffect(() => {
    const last = loadLast();
    if (last && !last.answered && getEmotion(last.emotion) && getNeed(last.need)) {
      setPrev(last);
      revisit.current = true;
      setStep("return");
    }
  }, []);

  // ambient glow follows the active hue — it turns toward the need at Learn
  // and stays there through Love and the close.
  const towardNeed = need && phaseIndex(step) >= 2;
  const glow = towardNeed ? need!.color : emotion ? emotion.color : "var(--ember)";

  function reset() {
    setEmotionKey(null);
    setSpecific(null);
    setIntensity(3);
    setBand("mid");
    setObs("");
    setObsSkipped(false);
    setObsAfterLet(false);
    setNeedKey(null);
    setNeedSpecific(null);
    setChosen(null);
    setOwn(false);
    setCustom("");
    setCue("");
    setIntensityEnd(null);
    setWeather(null);
    startedAt.current = Date.now();
    usedFriendDoor.current = false;
    unmeetableDoor.current = false;
    setStep("look");
  }

  // The chosen feeling's shades, tinted with its own hue, for the inner ring.
  const shadeItems: WheelItem[] | null = useMemo(
    () =>
      emotion
        ? emotion.specifics.map((sp, i) => ({
            key: sp,
            name: sp,
            // step each shade lighter so the ring reads as a range of one hue
            color: lighten(emotion.color, 0.12 + i * 0.16),
          }))
        : null,
    [emotion]
  );

  // The same treatment for needs, so both halves of the wheel work alike.
  const needShadeItems: WheelItem[] | null = useMemo(
    () =>
      need
        ? need.specifics.map((sp, i) => ({
            key: sp,
            name: sp,
            color: lighten(need.color, 0.12 + i * 0.16),
          }))
        : null,
    [need]
  );

  /** The sharpest word we have for the need. */
  const needWord = needSpecific || need?.name.toLowerCase() || "";

  /** What they actually wrote, if anything — spaces don't count as an observation. */
  const written = obs.trim();

  // the first-person half of the plan
  const actionMe = own ? custom.trim() : chosen?.me || "";
  const plan = planText(cue, actionMe);

  // ---- handlers ----
  function pickEmotion(key: string) {
    setEmotionKey(key);
    setSpecific(null);
  }
  function pickSpecific(sp: string) {
    setSpecific(sp);
    const e = getEmotion(emotionKey);
    setTimeout(() => setStep(e?.temper === "positive" ? "savor" : "intensity"), 180);
  }
  function commitIntensity() {
    if (band === "high") setStep("let");
    else setStep("observation");
  }
  function observationNext(skip: boolean) {
    if (skip) {
      setObs("");
      setObsSkipped(true);
    } else {
      setObsSkipped(!written);
    }
    setStep(obsAfterLet ? "distance" : "let");
  }
  function letReady() {
    if (band === "high" && !written && !obsSkipped) {
      setObsAfterLet(true);
      setStep("observation");
    } else {
      setStep("distance");
    }
  }
  function pickNeed(key: string) {
    setNeedKey(key);
    setNeedSpecific(null);
  }
  function chooseAction(a: Action | null) {
    setChosen(a);
    setOwn(a === null);
    if (a) setCustom("");
  }
  /**
   * Back to nothing picked — distinct from chooseAction(null), which means
   * "I'll write my own". Used when the Love step swaps its list of actions
   * out from under a selection that no longer exists in it.
   */
  function clearAction() {
    setChosen(null);
    setOwn(false);
    setCustom("");
  }
  // Required rather than defaulted: `onClick={commitPlan}` would otherwise
  // compile and hand this a MouseEvent, which is truthy, marking every plan
  // done-in-session and quietly wrecking the week-4 gate. Make the type refuse.
  function commitPlan(doneNow: boolean) {
    const at = new Date().toISOString();
    logTurn({
      at,
      seconds: Math.round((Date.now() - startedAt.current) / 1000),
      path: emotion?.temper === "positive" ? "savor" : "standard",
      emotion: emotionKey || "",
      shade: specific,
      intensity: emotion?.temper === "positive" ? null : intensity,
      scale: INTENSITY_SCALE,
      need: needKey || "",
      needShade: needSpecific,
      action: own ? "own" : chosen?.dir || "",
      wroteObservation: !!written,
      usedFriendDoor: usedFriendDoor.current,
      unmeetable: unmeetableDoor.current,
      // Both arrive later — the closing read on the next screen, the check-in
      // on some later visit.
      intensityEnd: null,
      weather: null,
      // The specificity test in research.md §3.3: a plan needs a moment as well
      // as a step. "I want to be more patient" has no moment and fails.
      planSpecific: !!cue.trim() && !!actionMe,
      revisit: revisit.current,
      // A step taken here is a real outcome and is recorded as one — but in its
      // own column, because plan.md's week-4 gate asks whether a plan carried
      // out of the session survives contact with a later day, and a step done
      // before the session ended never faced that test.
      doneNow,
      planHappened: doneNow ? true : null,
    });
    saveLast({
      emotion: emotionKey || "joy",
      need: needKey || "play",
      actionText: actionMe,
      needSpecific: needSpecific || undefined,
      cue: cue.trim(),
      logAt: at,
      // Already answered, so the check-in never raises it. Asking someone
      // whether they did a thing they told us they had done reads as not
      // having listened.
      answered: doneNow || undefined,
      when: Date.now(),
    });
    // A second lap after "sit in Let again" is its own turn with its own row, so
    // the closing read starts unanswered rather than carrying the first lap's.
    setIntensityEnd(null);
    setWeather(null);
    setStep(emotion?.temper === "positive" ? "close" : "now");
  }

  // ---- derived ----
  const phase = phaseIndex(step);

  // ================= RENDER =================
  return (
    <div className={`${styles.room} immersive`} style={{ "--glow": glow } as React.CSSProperties}>
      <div className={styles.aura} aria-hidden="true" />
      <div className={styles.shell}>
        <TopBar phase={phase} onBack={backFor(step)} />

        {/* Each step replaces the last in place, so announce the new one. */}
        <div className={styles.stage} key={step} aria-live="polite">
          {step === "return" && prev && (
            <ReturnScreen
              prev={prev}
              msg={returnMsg}
              onAnswer={(m, happened) => {
                setReturnMsg(m);
                markLastAnswered(happened);
              }}
              onBegin={() => {
                // Moving on counts as dealing with it — either way, asked once.
                markLastAnswered();
                setPrev(null);
                reset();
              }}
            />
          )}

          {step === "look" && (
            <div className={styles.screen}>
              <p className="label">Look &middot; look in</p>
              <div className={styles.cueSwap}>
                <p className={`${styles.cue} ${emotionKey ? styles.cueOff : ""}`}>
                  Bring to mind a feeling you&rsquo;d like to understand — from now, or a
                  moment you still carry. Turn to it.
                </p>
                <p className={`${styles.cue} ${!emotionKey ? styles.cueOff : ""}`}>
                  Closer — which shade of{" "}
                  <em style={{ color: emotion?.color }}>{emotion?.name.toLowerCase()}</em>?
                </p>
              </div>
              <Wheel
                items={EMO_ITEMS}
                selected={emotionKey}
                dimUnselected={!!emotionKey}
                // The shades open as a second ring inside the wheel rather
                // than as chips below it: same decision, one step closer in.
                inner={shadeItems}
                innerSelected={specific}
                hubTop={emotion ? emotion.name.toLowerCase() : "which"}
                hubBottom={emotion ? "" : "feeling?"}
                onPick={pickEmotion}
                onPickInner={pickSpecific}
              />
              {emotion ? (
                /* Affect labeling works without feeling like it works
                   (Lieberman et al., 2011) — so say so. */
                <p className={`${styles.sub} ${styles.dim} ${styles.center}`}>
                  Picking the exact word does more than it feels like it does. It
                  rarely feels like relief; it works anyway.
                </p>
              ) : (
                <p className={`${styles.sub} ${styles.dim} ${styles.center}`}>
                  Tap a feeling — or press the ring and swing it around.
                </p>
              )}
            </div>
          )}

          {step === "intensity" && emotion && (
            <IntensityScreen
              emotion={emotion}
              specific={specific}
              intensity={intensity}
              onChange={(v) => {
                setIntensity(v);
                // Rescaled with the 1–5 states: gripping/strong defer the
                // writing, barely-there/present skip straight to understanding.
                setBand(v >= 4 ? "high" : v <= 2 ? "low" : "mid");
              }}
              band={band}
              onNext={commitIntensity}
            />
          )}

          {step === "observation" && emotion && (
            <ObservationScreen
              obs={obs}
              setObs={setObs}
              onSkip={() => observationNext(true)}
              onNext={() => observationNext(false)}
            />
          )}

          {step === "let" && emotion && (
            <div className={styles.screen}>
              <p className="label">Let &middot; let it be</p>
              <p className={styles.cue}>
                {/* Quoted back as written — this is their line, not ours, so
                    it only gets the whitespace trimmed. */}
                {written
                  ? `You noticed “${written}” and you're feeling `
                  : "You're feeling "}
                <em style={{ color: emotion.color }}>
                  {specific || emotion.name.toLowerCase()}
                </em>
                .{" "}
                {band === "low"
                  ? "Let it rest here for a breath — you're looking at it now, not living in it."
                  : "You don't have to want this feeling for it to be allowed to be here."}
              </p>

              {band === "high" && <p className={styles.sub}>{emotion.release}</p>}
              {band === "mid" && (
                <p className={styles.sub}>
                  Nothing to fix, nothing to talk yourself out of — just breathe with it
                  for a moment.
                </p>
              )}

              {band !== "low" && <BreathEmber />}

              {band === "low" && (
                <p className={styles.sub}>
                  Notice it&rsquo;s here, without pushing it away or pulling it closer.
                  When you&rsquo;re ready, we&rsquo;ll understand what it&rsquo;s asking for.
                </p>
              )}

              {band === "high" && (
                <p className={styles.offramp}>
                  If this is too big to sit with, that&rsquo;s not failure — it&rsquo;s a
                  signal to reach out. In the US, call or text{" "}
                  <a href="tel:988">988</a> anytime.
                </p>
              )}
              <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
                <span className={styles.grow} />
                <button className="btn btn-primary" onClick={letReady}>
                  {band === "low" ? "Understand it" : "I'm ready"}
                </button>
              </div>
            </div>
          )}

          {step === "distance" && emotion && (
            <DistanceScreen
              feeling={specific || emotion.name.toLowerCase()}
              color={emotion.color}
              onNext={() => setStep("learn")}
            />
          )}

          {step === "learn" && emotion && (
            <div className={styles.screen}>
              <p className="label">Learn &middot; from a few steps back</p>
              {/* The wheel only makes sense if you know why it's there. Say the
                  premise first, then ask — and retire it once the need is
                  named, since by then the sentence below is saying it better,
                  and this step has no vertical room to spare on a phone. */}
              {!needSpecific && <p className={styles.premise}>{NEED_PREMISE}</p>}
              {/* Distanced question — the reflection form, rather than the
                  immersed form that produces rumination. It stays put while you
                  answer it; only the guidance beneath it changes. */}
              <p className={styles.cue}>
                {distancedNeed(specific || emotion.name.toLowerCase())}
              </p>
              <div className={styles.cueSwap}>
                <p className={`${styles.sub} ${styles.dim} ${needKey ? styles.cueOff : ""}`}>
                  Your task is to name that need. A few are lit as guesses —
                  overrule them.
                </p>
                <p
                  className={`${styles.sub} ${styles.dim} ${
                    needKey && !needSpecific ? "" : styles.cueOff
                  }`}
                >
                  Closer — which part of {need?.name.toLowerCase()}?
                </p>
                <p className={`${styles.sub} ${styles.dim} ${needSpecific ? "" : styles.cueOff}`}>
                  That&rsquo;s the need beneath the feeling.
                </p>
              </div>
              <Wheel
                items={NEED_ITEMS}
                selected={needKey}
                dimUnselected={true}
                glow={!needKey ? emotion.needs : []}
                inner={needShadeItems}
                innerSelected={needSpecific}
                hubTop={needKey ? need!.name.toLowerCase() : "which need"}
                hubBottom={needKey ? "" : "is missing?"}
                onPick={pickNeed}
                onPickInner={setNeedSpecific}
              />
              {needKey && need && needSpecific && (
                <SentenceBlock
                  obs={obs}
                  feeling={specific || emotion.name.toLowerCase()}
                  needName={needSpecific}
                  onConfirm={() => setStep("soothe")}
                  onRechoose={() => {
                    setNeedKey(null);
                    setNeedSpecific(null);
                  }}
                />
              )}
            </div>
          )}

          {step === "soothe" && emotion && need && (
            <SootheScreen
              temper={emotion.temper}
              specific={specific}
              needName={need.name.toLowerCase()}
              onFriendDoor={() => {
                usedFriendDoor.current = true;
              }}
              onNext={() => setStep("love")}
            />
          )}

          {step === "love" && emotion && need && (
            <LoveScreen
              emotion={emotion.temper}
              need={need}
              chosen={chosen}
              own={own}
              custom={custom}
              setCustom={setCustom}
              onChoose={chooseAction}
              onClearChoice={clearAction}
              onUnmeetable={() => {
                unmeetableDoor.current = true;
              }}
              onCommit={() => setStep("plan")}
            />
          )}

          {step === "savor" && emotion && (
            <SavorScreen
              emotion={emotion}
              specific={specific}
              chosen={chosen}
              onChoose={(a) => {
                setNeedKey("play");
                chooseAction(a);
              }}
              onNext={() => setStep("plan")}
            />
          )}

          {step === "plan" && emotion && (
            <PlanScreen
              temper={emotion.temper}
              obs={obs}
              cue={cue}
              setCue={setCue}
              actionMe={actionMe}
              plan={plan}
              onCommit={commitPlan}
            />
          )}

          {step === "now" && emotion && (
            <NowScreen
              feeling={specific || emotion.name.toLowerCase()}
              color={emotion.color}
              start={intensity}
              answered={intensityEnd !== null}
              weather={weather}
              onCommit={(v) => {
                const w = weatherFor(intensity, v);
                setIntensityEnd(v);
                setWeather(w);
                amendLastLog({ intensityEnd: v, weather: w });
              }}
              onReLet={() => setStep("let")}
              onClose={() => setStep("close")}
            />
          )}

          {step === "close" && emotion && (
            <CloseScreen
              emotion={emotion}
              specific={specific}
              need={need || getNeed("play")!}
              needWord={needWord || getNeed("play")!.name.toLowerCase()}
              obs={obs}
              plan={plan}
              onAgain={reset}
            />
          )}
        </div>

        <Footer />
      </div>
    </div>
  );

  // contextual back handler
  function backFor(s: Step): (() => void) | null {
    switch (s) {
      case "look":
        return null;
      case "intensity":
        return () => setStep("look");
      case "observation":
        return () => setStep(obsAfterLet ? "let" : "intensity");
      case "let":
        return () => setStep(band === "high" ? "intensity" : "observation");
      case "distance":
        return () => setStep("let");
      case "learn":
        return () => setStep("distance");
      case "soothe":
        return () => setStep("learn");
      case "love":
        return () => setStep("soothe");
      case "savor":
        return () => {
          setSpecific(null);
          setStep("look");
        };
      case "plan":
        return () => setStep(emotion?.temper === "positive" ? "savor" : "love");
      default:
        // Nothing goes backward from the closing screens.
        return null;
    }
  }
}

/* ---------- sub-components ---------- */

function TopBar({
  phase,
  onBack,
}: {
  phase: number;
  onBack: (() => void) | null;
}) {
  return (
    <div className={styles.topbar}>
      {onBack ? (
        <button className={styles.topbtn} onClick={onBack} aria-label="Back">
          ← Back
        </button>
      ) : (
        <Link className={styles.topbtn} href="/" aria-label="Home">
          ← Leave
        </Link>
      )}
      {phase >= 0 && phase <= 3 && (
        <div
          className={styles.pips}
          role="group"
          aria-label={`Step ${phase + 1} of 4: ${PHASES[phase]}`}
        >
          {PHASES.map((p, i) => (
            <span
              key={p}
              aria-hidden="true"
              className={`${styles.pip} ${
                i === phase ? styles.pipActive : i < phase ? styles.pipDone : ""
              }`}
            >
              <i />
              <span className={styles.pipLabel}>{p}</span>
            </span>
          ))}
        </div>
      )}
      {(phase < 0 || phase > 3) && <span className={styles.grow} />}
      {/* One-tap route to real support, on every screen without exception —
          in a new tab, so reaching for it never discards the turn in progress. */}
      <Link className={styles.topbtn} href="/about#care" target="_blank" rel="noopener">
        Support
      </Link>
    </div>
  );
}

function ReturnScreen({
  prev,
  msg,
  onAnswer,
  onBegin,
}: {
  prev: LastTurn;
  msg: string;
  onAnswer: (m: string, happened: boolean) => void;
  onBegin: () => void;
}) {
  const e = getEmotion(prev.emotion)!;
  const n = getNeed(prev.need)!;
  return (
    <div className={styles.screen}>
      <p className="label">Welcome back</p>
      <p className={styles.cue}>
        Last time, you moved from{" "}
        <em style={{ color: e.color }}>{e.name.toLowerCase()}</em> toward what you
        needed —{" "}
        <em className={styles.slot}>
          {needPhrase(prev.needSpecific || n.name.toLowerCase())}
        </em>
        .
      </p>
      <p className={styles.sub}>Your plan was:</p>
      <p className={styles.nurture}>
        {planText(prev.cue, prev.actionText) || "— (none named)"}
      </p>
      <p className={styles.cue} style={{ fontSize: 20 }}>
        Did it happen?
      </p>
      {/* Both answers carry the same visual weight — an accountability check
          that nudges toward "yes" collects flattery, not information. */}
      <div className={`${styles.row} ${styles.ctaIn}`}>
        <button
          className="btn btn-ghost"
          onClick={() =>
            onAnswer("Then the loop has turned once. It gets a little easier each time.", true)
          }
        >
          It did
        </button>
        <button
          className="btn btn-ghost"
          onClick={() =>
            onAnswer("No judgment — the plan is still yours. This turn may sharpen it, or hand you a truer one.", false)
          }
        >
          Not yet
        </button>
      </div>
      {msg && <p className={styles.sub}>{msg}</p>}
      <div
        className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}
        style={{ "--cta-delay": "1.15s" } as React.CSSProperties}
      >
        <span className={styles.grow} />
        <button className="btn btn-primary" onClick={onBegin}>
          Begin a new turn
        </button>
      </div>
    </div>
  );
}

/**
 * The five named states, as a native radio group: one tab stop, arrow keys
 * between options, and a real label per option — the same keyboard contract the
 * wheel has. A listbox built from divs would have needed all of that written by
 * hand and would still read worse to a screen reader.
 */
function IntensityChoice({
  name,
  legend,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <fieldset className={styles.states}>
      <legend className="sr-only">{legend}</legend>
      {INTENSITY_STATES.map((s) => (
        <label
          key={s.value}
          className={`${styles.state} ${value === s.value ? styles.stateOn : ""}`}
        >
          <input
            type="radio"
            name={name}
            value={s.value}
            checked={value === s.value}
            onChange={() => onChange(s.value)}
          />
          <span className={styles.stateLabel}>{s.label}</span>
          <span className={styles.stateDetail}>{s.detail}</span>
        </label>
      ))}
    </fieldset>
  );
}

function IntensityScreen({
  emotion,
  specific,
  intensity,
  onChange,
  band,
  onNext,
}: {
  emotion: (typeof EMOTIONS)[number];
  specific: string | null;
  intensity: number;
  onChange: (v: number) => void;
  band: Band;
  onNext: () => void;
}) {
  /**
   * Only the high band says anything, and only because it changes what happens
   * next: the writing step is skipped and the breath comes first, which is
   * otherwise invisible — the person just lands somewhere they didn't expect.
   *
   * The other two used to speak here and shouldn't have. Both went straight to
   * the writing screen, so "a breath with it" described the wrong screen, and
   * "go straight to understanding it" described a shortcut that doesn't exist —
   * low and mid route identically. A line that narrates the ordinary path adds
   * reading at the step with the least patience for it, and it was wrong.
   */
  const msg =
    band === "high" ? (
      <>
        That&rsquo;s a lot to hold. <b>Let&rsquo;s settle the body first</b> — words
        can come after.
      </>
    ) : null;
  return (
    <div className={styles.screen}>
      <p className="label">Look &middot; how strong</p>
      <p className={styles.cue}>
        You&rsquo;re feeling{" "}
        <em style={{ color: emotion.color }}>
          {specific || emotion.name.toLowerCase()}
        </em>
        . How alive is it right now, as you sit with it?
      </p>
      <div className={styles.intense}>
        <IntensityChoice
          name="intensity-start"
          legend="How alive it feels right now"
          value={intensity}
          onChange={onChange}
        />
        {/* Kept in the layout even when empty: its reserved height means moving
            between "clearly here" and "strong" doesn't shove the options under
            the thumb that's choosing them. */}
        <p className={styles.band}>{msg}</p>
      </div>
      <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
        <span className={styles.grow} />
        <button className="btn btn-primary" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}

function ObservationScreen({
  obs,
  setObs,
  onSkip,
  onNext,
}: {
  obs: string;
  setObs: (s: string) => void;
  onSkip: () => void;
  onNext: () => void;
}) {
  const evalHit = useMemo(() => {
    const v = obs.toLowerCase();
    return EVAL_WORDS.some((w) => v.includes(w));
  }, [obs]);
  return (
    <div className={styles.screen}>
      <p className="label">Look &middot; look out</p>
      <p className={styles.cue}>In one line — what happened?</p>
      <p className={styles.sub}>
        From today or a memory. Describe it like a camera would — just what was said or
        done. One line is the right length; the story about it can wait.
      </p>
      <div className={styles.builder}>
        {OBSERVATION_CHIPS.map((c) => (
          <button
            key={c}
            className={styles.bchip}
            onClick={() => setObs((obs ? obs.replace(/\s*$/, " ") : "") + c.replace("…", "").trim() + " ")}
          >
            {c}
          </button>
        ))}
      </div>
      <input
        className={styles.inp}
        value={obs}
        placeholder="e.g. “She said the report was late.”"
        onChange={(e) => setObs(e.target.value)}
        onKeyDown={onEnter(onNext)}
      />
      {evalHit && (
        <p className={styles.hint}>
          That sounds like an interpretation. What did they actually <em>say or do</em>? —
          you can leave it, this is just a nudge.
        </p>
      )}
      <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
        <button className="btn-text" onClick={onSkip}>
          Skip — I&rsquo;d rather not name it
        </button>
        <span className={styles.grow} />
        <button className="btn btn-primary" onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  );
}

/**
 * The self-distancing instruction. Kross, Ayduk & Mischel (2005) found the
 * perspective shift has to be a concrete spatial instruction — asking "why"
 * from inside the memory produces rumination instead of insight.
 */
function DistanceScreen({
  feeling,
  color,
  onNext,
}: {
  feeling: string;
  color: string;
  onNext: () => void;
}) {
  const [shown, setShown] = useState(prefersReduced() ? DISTANCE_CUES.length : 1);
  const [hurried, setHurried] = useState(false);
  useEffect(() => {
    if (hurried || shown >= DISTANCE_CUES.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), 2600);
    return () => clearTimeout(t);
  }, [shown, hurried]);
  const visible = hurried ? DISTANCE_CUES.length : shown;
  const ready = visible >= DISTANCE_CUES.length;
  return (
    <div className={styles.screen}>
      <p className="label">Learn &middot; step back</p>
      <p className={styles.cue}>
        Before we look underneath — put a little distance between you and feeling{" "}
        <em style={{ color }}>{feeling}</em>.
      </p>
      <div className={styles.reveal}>
        {DISTANCE_CUES.map((line, i) => (
          <p
            key={line}
            className={`${styles.revealLine} ${i < visible ? styles.revealShown : ""}`}
          >
            {line}
          </p>
        ))}
      </div>
      {/* The button holds back until the last line has landed — but there's
          always a way to get there sooner. */}
      <div className={`${styles.row} ${styles.rowEnd}`}>
        {!ready && (
          <button className="btn-text" onClick={() => setHurried(true)}>
            show it all
          </button>
        )}
        <span className={styles.grow} />
        {ready && (
          <button
            className={`btn btn-primary ${styles.ctaIn}`}
            style={{ "--cta-delay": "0.35s" } as React.CSSProperties}
            onClick={onNext}
          >
            I&rsquo;m watching from there
          </button>
        )}
      </div>
    </div>
  );
}

function SentenceBlock({
  obs,
  feeling,
  needName,
  onConfirm,
  onRechoose,
}: {
  obs: string;
  feeling: string;
  needName: string;
  onConfirm: () => void;
  onRechoose: () => void;
}) {
  // Same reason as the shade chips: this appears below the wheel in response
  // to a pick, so send focus to it rather than making people tab past wedges.
  const confirmRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    confirmRef.current?.focus();
  }, []);
  // The wheels hand over labels, not grammar — mend the seams before the
  // sentence writes itself.
  const clause = observationClause(obs);
  const needSaid = needPhrase(needName);
  const parts: { t: string; slot?: boolean }[] = clause
    ? [
        { t: "When " },
        { t: clause, slot: true },
        { t: ", I feel " },
        { t: feeling, slot: true },
        { t: ", because I need " },
        { t: needSaid, slot: true },
        { t: "." },
      ]
    : [
        { t: "I feel " },
        { t: feeling, slot: true },
        { t: ", because I need " },
        { t: needSaid, slot: true },
        { t: "." },
      ];
  // Animate word by word, not fragment by fragment. Each animated span is an
  // inline-block, and an inline-block swallows the space at its edges and
  // can't be broken across lines — so whole-fragment spans dropped the space
  // before every italic and stranded the following comma at a line start.
  const words = useMemo(() => tokenize(parts), [parts.map((p) => p.t).join("\u0000")]);
  // The sentence writes itself; the buttons arrive once the last word lands.
  const STEP = 0.1;
  const settled = words.length * STEP + 0.7;
  return (
    <div>
      <p className={styles.sentence}>
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span
              className={`${styles.word} ${w.slot ? styles.slot : ""}`}
              style={{ animationDelay: `${i * STEP}s` }}
            >
              {w.text}
            </span>
          </Fragment>
        ))}
      </p>
      <div
        className={`${styles.row} ${styles.ctaIn}`}
        style={{ "--cta-delay": `${settled}s` } as React.CSSProperties}
      >
        <button className="btn btn-primary" onClick={onConfirm} ref={confirmRef}>
          That&rsquo;s it
        </button>
        <button className="btn-text" onClick={onRechoose}>
          choose another need
        </button>
      </div>
    </div>
  );
}

/**
 * Love, part one: the soothing. This is the only step in the sequence with a
 * demonstrated in-session felt payoff (Kirschner et al., 2019), so it is paced
 * rather than instant — and it has a second door, because self-directed warmth
 * is aversive for some people (Gilbert et al., 2011).
 */
function SootheScreen({
  temper,
  specific,
  needName,
  onFriendDoor,
  onNext,
}: {
  temper: Temper;
  /** The shade they picked — shame needs different words than the rest of Hurt. */
  specific: string | null;
  needName: string;
  onFriendDoor: () => void;
  onNext: () => void;
}) {
  const copy = (specific && SHADE_SOOTHE[specific]) || SOOTHE[temper];
  const reduced = prefersReduced();
  const [shown, setShown] = useState(reduced ? copy.lines.length : 0);
  const [door, setDoor] = useState<"self" | "friend">("self");
  const [friendWords, setFriendWords] = useState("");
  const [turned, setTurned] = useState(false);
  const [hurried, setHurried] = useState(false);

  useEffect(() => {
    if (door !== "self" || shown >= copy.lines.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 2200 : 3400);
    return () => clearTimeout(t);
  }, [shown, door, copy.lines.length]);

  const settled = shown >= copy.lines.length || hurried;

  return (
    <div className={styles.screen}>
      <p className="label">Love &middot; warmth first</p>

      {door === "self" ? (
        <>
          <p className={styles.cue}>{copy.opener}</p>
          {!reduced && <BreathEmber />}
          <div className={styles.reveal}>
            {copy.lines.map((line, i) => (
              <p
                key={line}
                className={`${styles.revealLine} ${
                  i === copy.lines.length - 1 ? styles.revealLast : ""
                } ${i < (hurried ? copy.lines.length : shown) ? styles.revealShown : ""}`}
              >
                {line}
              </p>
            ))}
          </div>
          <p className={`${styles.sub} ${styles.dim}`}>{copy.gesture}</p>
          <div className={styles.row}>
            <button
              className="btn-text"
              onClick={() => {
                setDoor("friend");
                onFriendDoor();
              }}
            >
              This feels awkward — try it another way
            </button>
          </div>
        </>
      ) : (
        <>
          <p className={styles.cue}>{FRIEND_PROMPT}</p>
          <textarea
            className={styles.ta}
            value={friendWords}
            placeholder="what you'd say to them…"
            onChange={(e) => setFriendWords(e.target.value)}
            autoFocus
          />
          {friendWords.trim() && !turned && (
            <div className={styles.row}>
              <button className="btn btn-ghost" onClick={() => setTurned(true)}>
                I&rsquo;ve written it
              </button>
            </div>
          )}
          {turned && (
            <div className={styles.reveal}>
              <p className={`${styles.revealLine} ${styles.revealShown}`}>{FRIEND_TURN}</p>
              <p className={`${styles.revealLine} ${styles.revealShown} ${styles.revealLast}`}>
                &ldquo;{friendWords.trim()}&rdquo;
              </p>
            </div>
          )}
          <div className={styles.row}>
            <button className="btn-text" onClick={() => setDoor("self")}>
              back to the other way
            </button>
          </div>
        </>
      )}

      <div className={`${styles.row} ${styles.rowEnd}`}>
        {door === "self" && !settled ? (
          <button className="btn-text" onClick={() => setHurried(true)}>
            show it all
          </button>
        ) : (
          <span />
        )}
        <span className={styles.grow} />
        {/* This is the step meant to be dwelt in — the way forward appears
            once the last kindness has landed. */}
        {(door === "friend" || settled) && (
          <button
            className={`btn btn-primary ${styles.ctaIn}`}
            style={{ "--cta-delay": "0.45s" } as React.CSSProperties}
            onClick={onNext}
          >
            Now — {needName}
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Love, part two: Neff's "fierce" self-compassion — kindness pointed at
 * meeting the need, which is also the bridge into the plan.
 */
function LoveScreen({
  emotion,
  need,
  chosen,
  own,
  custom,
  setCustom,
  onChoose,
  onClearChoice,
  onUnmeetable,
  onCommit,
}: {
  emotion: Temper;
  need: (typeof NEEDS)[number];
  chosen: Action | null;
  own: boolean;
  custom: string;
  setCustom: (s: string) => void;
  onChoose: (a: Action | null) => void;
  onClearChoice: () => void;
  onUnmeetable: () => void;
  onCommit: () => void;
}) {
  const order = TEMPER_ORDER[emotion];
  // The fourth door: some needs can't be met, and the question has to change
  // rather than the person having to answer a wrong one. See TENDING_ACTIONS.
  const [unmeetable, setUnmeetable] = useState(false);
  const pool = unmeetable ? TENDING_ACTIONS : need.actions;
  const sorted = useMemo(
    () =>
      [...pool].sort((a, b) => order.indexOf(a.dir) - order.indexOf(b.dir)),
    [pool, order]
  );
  const canCommit = own ? custom.trim().length > 0 : !!chosen;
  return (
    <div className={styles.screen}>
      <p className="label">Love &middot; honoring the need</p>
      <p className={styles.nurture}>
        {unmeetable
          ? "Then the kind thing isn't a step toward it. It's how you treat yourself while it stays true."
          : need.honor}
      </p>
      <p className={styles.cue} style={{ fontSize: 22 }}>
        {/* "honoring your need for mattering" — the detour through "your need
            for" is what keeps the eight family names all grammatical here. */}
        {unmeetable ? (
          <>What would be kind, given that this part isn&rsquo;t going to change?</>
        ) : (
          <>
            So — what would honoring your need for{" "}
            <em className={styles.slot}>{need.name.toLowerCase()}</em> actually look like?
          </>
        )}
      </p>
      <div className={styles.actions}>
        {sorted.map((a: Action) => (
          <button
            key={a.t}
            className={`${styles.act} ${chosen?.t === a.t ? styles.actOn : ""}`}
            aria-pressed={chosen?.t === a.t}
            onClick={() => onChoose(a)}
          >
            <span className={styles.dir}>{DIRECTION_LABEL[a.dir]}</span>
            <b>{a.t}</b>
          </button>
        ))}
        <button
          className={`${styles.act} ${own ? styles.actOn : ""}`}
          aria-pressed={own}
          onClick={() => onChoose(null)}
        >
          <span className={styles.dir}>your own</span>
          <b>Write my own step…</b>
        </button>
      </div>
      {!unmeetable && (
        <div className={styles.row}>
          <button
            className="btn-text"
            onClick={() => {
              setUnmeetable(true);
              onUnmeetable();
              // The action list is about to change; a pick from the old one
              // would still commit its own text.
              onClearChoice();
            }}
          >
            This one can&rsquo;t be met
          </button>
        </div>
      )}
      {own && (
        <div>
          <input
            className={styles.inp}
            value={custom}
            placeholder="e.g. text Sam and ask if he's free Thursday"
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={onEnter(() => canCommit && onCommit())}
            autoFocus
          />
          <p className={`${styles.sub} ${styles.dim}`} style={{ marginTop: 8 }}>
            One check: could you finish it within a day, and know when it&rsquo;s done?
            Smaller is how loops keep turning.
          </p>
          {/* Prohibitions rebound — see readsAsNegation. A nudge, never a block. */}
          {readsAsNegation(custom) && (
            <p className={`${styles.sub} ${styles.dim}`} style={{ marginTop: 8 }}>
              If that&rsquo;s a step away from something, try writing what
              you&rsquo;ll do <em>instead</em>. Plans shaped as
              &ldquo;don&rsquo;t&rdquo; tend to pull you back toward the thing.
            </p>
          )}
        </div>
      )}
      <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
        <span className={styles.grow} />
        <button
          className="btn btn-primary"
          disabled={!canCommit}
          onClick={onCommit}
        >
          That&rsquo;s the one
        </button>
      </div>
    </div>
  );
}

function SavorScreen({
  emotion,
  specific,
  chosen,
  onChoose,
  onNext,
}: {
  emotion: (typeof EMOTIONS)[number];
  specific: string | null;
  chosen: Action | null;
  onChoose: (a: Action) => void;
  onNext: () => void;
}) {
  const copy = SOOTHE.positive;
  return (
    <div className={styles.screen}>
      <p className="label">Savor</p>
      <p className={styles.cue}>
        Feeling{" "}
        <em style={{ color: emotion.color }}>
          {specific || emotion.name.toLowerCase()}
        </em>{" "}
        is worth staying with.
      </p>
      <BreathEmber />
      <p className={styles.savor}>
        Where do you feel it? {copy.lines[1]} When it&rsquo;s landed, pass a
        little of it on.
      </p>
      <div className={styles.actions}>
        {SAVOR_ACTIONS.map((a) => (
          <button
            key={a.t}
            className={`${styles.act} ${chosen?.t === a.t ? styles.actOn : ""}`}
            aria-pressed={chosen?.t === a.t}
            onClick={() => onChoose(a)}
          >
            <span className={styles.dir}>{DIRECTION_LABEL[a.dir]}</span>
            <b>{a.t}</b>
          </button>
        ))}
      </div>
      <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
        <span className={styles.grow} />
        <button
          className="btn btn-primary"
          disabled={!chosen}
          onClick={onNext}
        >
          That&rsquo;s the one
        </button>
      </div>
    </div>
  );
}

/**
 * The close: an implementation intention, rehearsed once.
 * Gollwitzer & Sheeran (2006); Keller et al. (2024).
 */
function PlanScreen({
  temper,
  obs,
  cue,
  setCue,
  actionMe,
  plan,
  onCommit,
}: {
  temper: Temper;
  obs: string;
  cue: string;
  setCue: (s: string) => void;
  actionMe: string;
  plan: string;
  /** `doneNow` when they say the step already happened, here, in the session. */
  onCommit: (doneNow: boolean) => void;
}) {
  const [rehearsing, setRehearsing] = useState(false);
  const [copied, setCopied] = useState(false);
  // Some steps take five seconds — writing one line down, naming one thing.
  // Scheduling those for tomorrow is ceremony around something already within
  // reach, so the screen lets a person say they just did it instead.
  //
  // Past tense on purpose. "I'll do it now" would be one more intention, and
  // the log already has a field for those; "I just did it" is a report, and is
  // the only version worth recording as an outcome.
  const [didItNow, setDidItNow] = useState(false);
  // Both halves as planText will say them — the preview and the plan they
  // rehearse must never be two different sentences.
  const cueSaid = cueClause(cue);
  const stepSaid = actionPhrase(actionMe);
  const suggestions = useMemo(() => {
    const list = [...CUES[temper]];
    if (obs.trim()) list.unshift("I'm in that situation again");
    return list;
  }, [temper, obs]);

  function copy() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(plan).then(() => setCopied(true));
    }
  }

  if (rehearsing) {
    return (
      <div className={styles.screen}>
        <p className="label">Read it once</p>
        <p className={`${styles.sub}`}>
          Out loud if you can. Plans that get rehearsed once are the ones that hold.
        </p>
        <p className={styles.planBig}>{plan}</p>
        {/* Give the plan itself a beat to be read before anything to press. */}
        <div
          className={`${styles.row} ${styles.ctaIn}`}
          style={{ "--cta-delay": "1.3s" } as React.CSSProperties}
        >
          {didItNow ? (
            // Nothing to schedule and nothing to keep — the calendar and the
            // copy are both about carrying this forward, and it has arrived.
            <p className={styles.doneNote}>
              Then it&rsquo;s done, and there&rsquo;s nothing to carry. We
              won&rsquo;t ask about it next time.
            </p>
          ) : (
            <>
              {/* One event, carrying the whole if-then as its title, so what
                  surfaces later is the plan and not a bare errand. */}
              <button
                className="btn btn-ghost"
                onClick={() => download("peace-muse-plan.ics", "text/calendar", icsFor(plan, new Date()))}
              >
                Add to calendar
              </button>
              <button className="btn btn-ghost" onClick={copy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <button className="btn btn-ghost" onClick={() => setDidItNow(true)}>
                I just did it
              </button>
            </>
          )}
        </div>
        <div
          className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}
          style={{ "--cta-delay": "1.55s" } as React.CSSProperties}
        >
          <button
            className="btn-text"
            onClick={() => {
              setDidItNow(false);
              setRehearsing(false);
            }}
          >
            change it
          </button>
          <span className={styles.grow} />
          <button className="btn btn-primary" onClick={() => onCommit(didItNow)}>
            {didItNow ? "Good" : <>I&rsquo;ve read it</>}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <p className="label">The plan</p>
      <p className={styles.cue}>
        A step keeps better when it&rsquo;s tied to a moment. What will tell you
        it&rsquo;s time?
      </p>
      {obs.trim() && (
        <p className={`${styles.sub} ${styles.dim}`}>You wrote: &ldquo;{obs.trim()}&rdquo;</p>
      )}
      <div className={styles.builder}>
        {suggestions.map((s) => (
          <button
            key={s}
            className={`${styles.bchip} ${cue === s ? styles.bchipOn : ""}`}
            aria-pressed={cue === s}
            onClick={() => setCue(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <input
        className={styles.inp}
        value={cue}
        placeholder="…or write your own cue"
        onChange={(e) => setCue(e.target.value)}
        onKeyDown={onEnter(() => cue.trim() && setRehearsing(true))}
        aria-label="The cue for your plan"
      />
      <div className={styles.planBox}>
        <p className={styles.planLine}>
          <b>If</b>{" "}
          <span className={cueSaid ? styles.slot : styles.blank}>
            {cueSaid || "a moment you'll notice"}
          </span>
          ,<br />
          <b>then I will</b> <span className={styles.slot}>{stepSaid}</span>.
        </p>
      </div>
      <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
        <span className={styles.grow} />
        <button
          className="btn btn-primary"
          disabled={!cue.trim()}
          onClick={() => setRehearsing(true)}
        >
          That&rsquo;s my plan
        </button>
      </div>
    </div>
  );
}

/**
 * The one-item post measure — deliberately placed *before* the final screen, so
 * the last impression is the payoff and not an instrument (peak-end).
 *
 * It is the opening slider come back around, on the same 1–10 scale, because two
 * readings only mean something if you can subtract one from the other. Asking
 * lighter/same/heavier *as well* would make this a scale, which research.md §4
 * rules out at the end of a session — so that reading is derived from the delta
 * and shown back as the answer to the question they just gave.
 */
function NowScreen({
  feeling,
  color,
  start,
  answered,
  weather,
  onCommit,
  onReLet,
  onClose,
}: {
  feeling: string;
  color: string;
  start: number;
  answered: boolean;
  weather: Weather | null;
  onCommit: (v: number) => void;
  onReLet: () => void;
  onClose: () => void;
}) {
  // Opens where they left it, so any movement is something they chose to say
  // rather than an artefact of where the handle happened to sit.
  const [value, setValue] = useState(start);

  // Acknowledge, then move on to the warm screen on its own.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (weather !== "lighter" && weather !== "same") return;
    const t = setTimeout(() => closeRef.current(), 1800);
    return () => clearTimeout(t);
  }, [weather]);

  return (
    <div className={styles.screen}>
      <p className="label">One question, then we&rsquo;re done</p>
      <p className={styles.cue}>
        When you started, <em style={{ color }}>{feeling}</em> was{" "}
        <em className={styles.slot}>{intensityState(start).label.toLowerCase()}</em>.
        Where is it now?
      </p>
      <div className={styles.intense}>
        <IntensityChoice
          name="intensity-end"
          legend="How alive it feels now"
          value={value}
          onChange={(v) => {
            setValue(v);
            // Still live after answering: someone who picked the wrong one can
            // correct it, and the correction is what gets kept. Disabling the
            // group instead would grey it out and make the answer they just
            // gave look broken.
            if (answered) onCommit(v);
          }}
        />
      </div>

      {!answered ? (
        <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
          <button className="btn-text" onClick={onClose}>
            skip
          </button>
          <span className={styles.grow} />
          <button className="btn btn-primary" onClick={() => onCommit(value)}>
            That&rsquo;s where it is
          </button>
        </div>
      ) : (
        <>
          {weather === "lighter" && (
            <p className={styles.wnote}>
              {start - value >= 2
                ? "That’s a real drop. Let that register."
                : "Lighter than it was. Let that register."}
            </p>
          )}
          {weather === "same" && (
            <p className={styles.wnote}>
              Still {intensityState(value).label.toLowerCase()}, and that&rsquo;s
              honest — the sentence itself is the achievement.
            </p>
          )}
          {weather === "heavier" && (
            <>
              <p className={`${styles.wnote} ${styles.wnoteHeavy}`}>
                Some feelings take more than one pass. You can{" "}
                <button className="btn-inline" onClick={onReLet}>
                  sit in Let again
                </button>
                , or reach out — <a href="tel:988">988</a>, anytime.
              </p>
              <div className={`${styles.row} ${styles.rowEnd} ${styles.ctaIn}`}>
                <span className={styles.grow} />
                <button className="btn btn-primary" onClick={onClose}>
                  Close gently
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

/**
 * The last screen. Peak-end: this surface disproportionately determines how the
 * session is remembered and whether the user comes back (Redelmeier, Katz &
 * Kahneman, 2003). Warm, quiet, and nothing effortful on it.
 */
function CloseScreen({
  emotion,
  specific,
  need,
  needWord,
  obs,
  plan,
  onAgain,
}: {
  emotion: (typeof EMOTIONS)[number];
  specific: string | null;
  need: (typeof NEEDS)[number];
  needWord: string;
  obs: string;
  plan: string;
  onAgain: () => void;
}) {
  const positive = emotion.temper === "positive";
  const feeling = specific || emotion.name.toLowerCase();
  const clause = observationClause(obs);
  const needSaid = needPhrase(needWord);
  const [kept, setKept] = useState(false);

  // Defined once, as fragments, so the card on screen and the text someone
  // copies away are the same sentence and cannot drift apart.
  const sentence: { t: string; slot?: boolean }[] = positive
    ? [
        { t: "A moment of feeling " },
        { t: feeling, slot: true },
        { t: " — and something to pass on." },
      ]
    : [
        ...(clause
          ? [{ t: "When " }, { t: clause, slot: true }, { t: ", I feel " }]
          : [{ t: "I feel " }]),
        { t: feeling, slot: true },
        { t: ", because I need " },
        { t: needSaid, slot: true },
        { t: "." },
      ];

  function keep() {
    const text = turnAsText(sentence.map((p) => p.t).join(""), plan, new Date());
    navigator.clipboard?.writeText(text).then(() => setKept(true));
  }

  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        <div className={styles.crumbs}>
          <i style={{ background: emotion.color }} />
          {emotion.name}
          <span style={{ color: "var(--faint)" }}>→</span>
          <i style={{ background: need.color }} />
          {need.name}
        </div>
        <p className={styles.cardSentence}>
          {sentence.map((p, i) =>
            p.slot ? (
              <span key={i} className={styles.slot}>
                {p.t}
              </span>
            ) : (
              <Fragment key={i}>{p.t}</Fragment>
            )
          )}
        </p>
        <div className={styles.step}>
          <p className={styles.stepLabel}>Your plan</p>
          <p className={styles.stepText}>{plan}</p>
        </div>
      </div>

      <p className={styles.closing}>
        You turned toward it, let it be, heard what it was asking for, and chose one
        kind thing. That&rsquo;s the whole turn.
      </p>
      <p className={`${styles.sub} ${styles.dim} ${styles.center}`}>
        Nothing else to do here. Close the tab whenever you like.
      </p>

      {/* Subordinate by design (research.md §3.4) — an offer to take the turn
          with you, never a thing to do before you're allowed to leave.
          Says "copy" rather than "keep": next to "walk it again", "keep this
          turn" read as staying in it — the opposite of what it does. */}
      <div className={styles.afterward}>
        <button className="btn-text" onClick={keep}>
          {kept ? "copied ✓" : "copy this turn"}
        </button>
        <span className={styles.afterDot}>&middot;</span>
        <button className="btn-text" onClick={onAgain}>
          walk it again
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        marginTop: 22,
        paddingTop: 16,
        borderTop: "1px solid var(--edge)",
        color: "var(--faint)",
        fontSize: 12.5,
        textAlign: "center",
      }}
    >
      A reflection practice — not therapy.{" "}
      <Link
        href="/about#care"
        target="_blank"
        rel="noopener"
        style={{ color: "var(--muted)", textDecoration: "underline" }}
      >
        When to reach for more
      </Link>
      . Nothing you write leaves your device.
    </footer>
  );
}
