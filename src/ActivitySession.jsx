    import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Clock3,
  CheckCircle2,
  Wind,
  Heart,
  Brain,
  Leaf,
  Star,
} from "lucide-react";

const activities = {
  breathing: {
    title: "Guided Breathing",
    subtitle: "Slow down and reconnect with your breath.",
    description:
      "Take a gentle moment to focus on your breathing. There is no need to force or hold your breath.",
    icon: Wind,
    color: "#9b7ade",
    steps: [
      "Sit comfortably and relax your shoulders.",
      "Breathe in slowly and gently.",
      "Now breathe out naturally.",
      "Let your breathing return to its own rhythm.",
    ],
    guidance: [
      "Find a comfortable position. Relax your shoulders.",
      "Gently breathe in. There is no need to rush.",
      "Slowly breathe out and release any tension.",
      "Continue breathing naturally and comfortably.",
    ],
    stepInterval: 9,
  },

  mindfulness: {
    title: "Mindful Meditation",
    subtitle: "Give your mind a peaceful pause.",
    description:
      "Bring your attention to the present moment without judging your thoughts.",
    icon: Brain,
    color: "#a17bd8",
    steps: [
      "Find a comfortable sitting position.",
      "Notice the feeling of your body resting.",
      "Gently notice the sounds around you.",
      "Allow thoughts to come and go.",
      "Bring your attention back to the present.",
    ],
    guidance: [
      "Settle into a comfortable position.",
      "Notice your body resting in this moment.",
      "Listen gently to the sounds around you.",
      "Let your thoughts pass without judging them.",
      "Return your attention to the present moment.",
    ],
    stepInterval: 15,
  },

  grounding: {
    title: "5 Senses Grounding",
    subtitle: "Reconnect with the world around you.",
    description:
      "Use your senses to notice your surroundings and bring your attention back to the present.",
    icon: Leaf,
    color: "#80ad9b",
    steps: [
      "Notice 5 things you can see.",
      "Notice 4 things you can feel.",
      "Notice 3 things you can hear.",
      "Notice 2 things you can smell.",
      "Notice 1 thing you can taste.",
    ],
    guidance: [
      "Look around and gently notice five things you can see.",
      "Notice four things you can physically feel.",
      "Listen carefully and notice three sounds.",
      "Notice two scents around you, if possible.",
      "Notice one taste, or simply the feeling in your mouth.",
    ],
    stepInterval: 15,
  },

  affirmations: {
    title: "Positive Affirmations",
    subtitle: "Make space for kinder thoughts.",
    description:
      "Read or listen to gentle reminders that encourage patience, confidence and self-kindness.",
    icon: Star,
    color: "#d49ac3",
    steps: [
      "I am learning and growing every day.",
      "I deserve kindness and respect.",
      "I can take things one step at a time.",
      "My feelings are valid.",
      "I am allowed to rest and recharge.",
    ],
    guidance: [
      "I am learning and growing every day.",
      "I deserve kindness and respect.",
      "I can take things one step at a time.",
      "My feelings are valid.",
      "I am allowed to rest and recharge.",
    ],
    stepInterval: 10,
  },

  stretching: {
    title: "Gentle Stretch Break",
    subtitle: "Give yourself a comfortable reset.",
    description:
      "Try a few gentle movements within a comfortable range. Stop if anything feels uncomfortable.",
    icon: Heart,
    color: "#d49b9e",
    steps: [
      "Relax your shoulders.",
      "Gently move your neck within a comfortable range.",
      "Stretch your arms softly.",
      "Relax your hands and fingers.",
      "Take a comfortable natural breath.",
    ],
    guidance: [
      "Let your shoulders relax naturally.",
      "Gently move your neck only as far as feels comfortable.",
      "Stretch your arms softly without forcing the movement.",
      "Relax your hands and gently move your fingers.",
      "Pause and breathe naturally.",
    ],
    stepInterval: 13,
  },

  gratitude: {
    title: "Gratitude Practice",
    subtitle: "Notice the little things that matter.",
    description:
      "Take a moment to appreciate something positive, meaningful or comforting in your day.",
    icon: Sparkles,
    color: "#d7ad75",
    steps: [
      "Think of one small thing that made you happy.",
      "Remember someone who supports you.",
      "Notice something you appreciate about today.",
      "Think of something you are proud of.",
      "Take a moment to appreciate yourself.",
    ],
    guidance: [
      "Think of one small thing that made you happy.",
      "Remember someone who makes your day better.",
      "Notice something you appreciate about today.",
      "Think of one thing you handled well.",
      "Give yourself a moment of appreciation.",
    ],
    stepInterval: 15,
  },

  "self-love": {
    title: "Self-Love Moments",
    subtitle: "Treat yourself with patience and care.",
    description:
      "Pause and remember that you deserve the same kindness you offer to others.",
    icon: Heart,
    color: "#d58eb9",
    steps: [
      "Take a comfortable pause.",
      "Think of something you like about your personality.",
      "Remember a challenge you have worked through.",
      "Give yourself permission to make mistakes.",
      "Choose one kind thing to tell yourself.",
    ],
    guidance: [
      "Take a comfortable pause and settle in.",
      "Think of one quality you appreciate about yourself.",
      "Remember something you have learned recently.",
      "Remind yourself that making mistakes is part of learning.",
      "Tell yourself: I deserve patience and kindness.",
    ],
    stepInterval: 15,
  },
};

/* ANIMATED WELLNESS LADY */

function AnimatedLady({ activityId, currentStep, isRunning }) {
  const isStretching = activityId === "stretching";
  const isBreathing = activityId === "breathing";
  const isMeditation = activityId === "mindfulness";

  const stretchPose = isStretching
    ? `stretch-pose-${currentStep}`
    : "";

  return (
    <div className={`lady-scene ${isRunning ? "lady-active" : ""}`}>
      <div className="lady-glow" />

      <div className="lady-sparkle sparkle-one">✦</div>
      <div className="lady-sparkle sparkle-two">✧</div>
      <div className="lady-sparkle sparkle-three">✦</div>

      <svg
        className={`wellness-lady ${stretchPose} ${
          isBreathing ? "breathing-lady" : ""
        } ${isMeditation ? "meditation-lady" : ""}`}
        viewBox="0 0 300 330"
        role="img"
        aria-label="Animated wellness illustration"
      >
        <defs>
          <linearGradient id="ladyHair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#533b65" />
            <stop offset="100%" stopColor="#9b6489" />
          </linearGradient>

          <linearGradient id="ladyDress" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b28ae5" />
            <stop offset="100%" stopColor="#8057bd" />
          </linearGradient>

          <linearGradient id="ladySkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8d6c3" />
            <stop offset="100%" stopColor="#e9b9a6" />
          </linearGradient>
        </defs>

        <path
          d="M104 95 C82 28 119 12 154 18 C204 12 224 55 201 111 L207 166 L91 166 Z"
          fill="url(#ladyHair)"
        />

        <path
          d="M132 111 L132 145 L169 145 L169 111"
          fill="url(#ladySkin)"
        />

        <g className="lady-body">
          <path
            d="M111 143 Q150 125 190 143 L207 218 Q150 249 93 218 Z"
            fill="url(#ladyDress)"
          />

          <path
            d="M115 147 Q150 170 186 147"
            fill="none"
            stroke="#e8d4fa"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        <path
          d="M110 211 C80 230 65 260 91 274 C111 286 143 270 150 252"
          fill="none"
          stroke="#815d9b"
          strokeWidth="24"
          strokeLinecap="round"
        />

        <path
          d="M190 211 C220 230 235 260 209 274 C189 286 157 270 150 252"
          fill="none"
          stroke="#815d9b"
          strokeWidth="24"
          strokeLinecap="round"
        />

        <path
          d="M88 273 Q119 295 150 267"
          fill="none"
          stroke="#f0c5b1"
          strokeWidth="13"
          strokeLinecap="round"
        />

        <path
          d="M212 273 Q181 295 150 267"
          fill="none"
          stroke="#f0c5b1"
          strokeWidth="13"
          strokeLinecap="round"
        />

        <g className="lady-left-arm">
          <path
            d="M112 151 Q83 174 95 205 Q104 219 122 207"
            fill="none"
            stroke="url(#ladySkin)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="122" cy="207" r="9" fill="#f0c5b1" />
        </g>

        <g className="lady-right-arm">
          <path
            d="M188 151 Q217 174 205 205 Q196 219 178 207"
            fill="none"
            stroke="url(#ladySkin)"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="178" cy="207" r="9" fill="#f0c5b1" />
        </g>

        <g className="lady-head">
          <ellipse
            cx="150"
            cy="83"
            rx="39"
            ry="47"
            fill="url(#ladySkin)"
          />

          <path
            d="M111 82 C103 34 137 22 161 29 C195 31 202 57 189 91 C181 65 170 55 157 52 C145 68 126 73 111 82Z"
            fill="url(#ladyHair)"
          />

          <path
            d="M130 91 Q137 97 144 91"
            fill="none"
            stroke="#65475e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M157 91 Q164 97 171 91"
            fill="none"
            stroke="#65475e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M141 108 Q150 115 159 108"
            fill="none"
            stroke="#bb777c"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M111 72 Q91 104 106 155 Q119 142 116 112"
            fill="url(#ladyHair)"
          />

          <path
            d="M189 72 Q209 104 194 155 Q181 142 184 112"
            fill="url(#ladyHair)"
          />
        </g>

        {isMeditation && (
          <g className="meditation-hands">
            <path
              d="M115 207 Q135 225 150 207 Q165 225 185 207"
              fill="none"
              stroke="#f0c5b1"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      <div className="lady-ground-shadow" />

      <div className="lady-caption">
        {isBreathing
          ? "Breathe gently"
          : isMeditation
          ? "Find your calm"
          : isStretching
          ? "Move gently"
          : "Be kind to yourself"}
      </div>
    </div>
  );
}

/* MAIN COMPONENT */

export default function ActivitySession() {
  const navigate = useNavigate();
  const { activityId } = useParams();

  const activity = activities[activityId] || activities.breathing;
  const ActiveIcon = activity.icon;

  const [duration, setDuration] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  const stepTimerRef = useRef(null);

  const totalSeconds = duration * 60;

  const progress = Math.min(
    100,
    Math.max(0, ((totalSeconds - secondsLeft) / totalSeconds) * 100)
  );

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const currentInstruction =
    activity.steps[currentStep] || activity.steps[0];

  /* VOICE SUPPORT */

  const stopVoice = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    }
  }, []);

  const speak = useCallback(
    (message, force = false) => {
      if (
        (!voiceEnabled && !force) ||
        !("speechSynthesis" in window) ||
        typeof window.SpeechSynthesisUtterance === "undefined"
      ) {
        return;
      }

      const synth = window.speechSynthesis;

      // Clear any previous speech.
      synth.cancel();

      // Helps recover speech playback on mobile browsers.
      synth.resume();

      const utterance = new window.SpeechSynthesisUtterance(message);

      const availableVoices = synth.getVoices();

      const englishVoice =
        availableVoices.find((voice) =>
          voice.lang?.toLowerCase().startsWith("en-us")
        ) ||
        availableVoices.find((voice) =>
          voice.lang?.toLowerCase().startsWith("en")
        );

      if (englishVoice) {
        utterance.voice = englishVoice;
        utterance.lang = englishVoice.lang;
      } else {
        utterance.lang = "en-US";
      }

      utterance.rate = 0.9;
      utterance.pitch = 1.03;
      utterance.volume = 1;

      utterance.onend = () => {
        synth.resume();
      };

      utterance.onerror = (event) => {
        console.warn("Activity voice playback:", event.error);
        synth.resume();
      };

      // Speak immediately instead of waiting for a delayed callback.
      synth.speak(utterance);
    },
    [voiceEnabled]
  );

  /* BACK NAVIGATION */

  const handleBack = () => {
    stopVoice();

    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/relaxation");
    }
  };

  /* MAIN TIMER */

  useEffect(() => {
    if (!isRunning) return undefined;

    const timer = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setIsRunning(false);
        setCompleted(true);
        stopVoice();
      } else {
        setSecondsLeft((previous) => previous - 1);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [isRunning, secondsLeft, stopVoice]);

  /* ACTIVITY INSTRUCTIONS */

  useEffect(() => {
    if (!isRunning) return undefined;

    stepTimerRef.current = window.setInterval(() => {
      setCurrentStep((previous) => {
        return (previous + 1) % activity.steps.length;
      });
    }, activity.stepInterval * 1000);

    return () => {
      if (stepTimerRef.current !== null) {
        window.clearInterval(stepTimerRef.current);
        stepTimerRef.current = null;
      }
    };
  }, [
    isRunning,
    activity.steps.length,
    activity.stepInterval,
  ]);

  /* SPEAK WHEN STEP CHANGES */

  useEffect(() => {
    if (!isRunning || currentStep === 0) return;

    speak(activity.guidance[currentStep]);
  }, [currentStep, isRunning, activity.guidance, speak]);

  /* COMPLETION VOICE */

  useEffect(() => {
    if (completed) {
      speak(
        "Your session is complete. Well done for taking this time for yourself."
      );
    }
  }, [completed, speak]);

  /* CLEANUP */

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      if (stepTimerRef.current !== null) {
        window.clearInterval(stepTimerRef.current);
      }
    };
  }, []);

  /* HANDLERS */

  const handleStart = () => {
    // Mobile browsers may suspend speech until a user interaction.
    if ("speechSynthesis" in window) {
      window.speechSynthesis.resume();
    }

    if (completed) {
      setSecondsLeft(totalSeconds);
      setCurrentStep(0);
      setCompleted(false);
      speak(activity.guidance[0]);
    } else if (!hasStarted) {
      speak(activity.guidance[0]);
    } else {
      speak(activity.guidance[currentStep]);
    }

    setHasStarted(true);
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
    stopVoice();
  };

  const handleRestart = () => {
    setIsRunning(false);
    setHasStarted(false);
    setCompleted(false);
    setSecondsLeft(totalSeconds);
    setCurrentStep(0);
    stopVoice();
  };

  const handleDurationChange = (value) => {
    setDuration(value);
    setSecondsLeft(value * 60);
    setIsRunning(false);
    setHasStarted(false);
    setCompleted(false);
    setCurrentStep(0);
    stopVoice();
  };

  const handleVoiceToggle = () => {
    if (voiceEnabled) {
      stopVoice();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);

      // Voice starts directly from the button interaction.
      if ("speechSynthesis" in window) {
        window.speechSynthesis.resume();
      }

      if (isRunning) {
        speak(activity.guidance[currentStep], true);
      }
    }
  };

  /* UI */

  return (
    <div className="activity-session-page">
      <style>{`
        .activity-session-page {
          min-height: 100vh;
          padding: 35px 6%;
          background:
            radial-gradient(circle at 10% 10%, rgba(185,151,238,.16), transparent 30%),
            radial-gradient(circle at 90% 80%, rgba(231,165,210,.15), transparent 30%),
            var(--mm-bg,#f8f6ff);
          color: var(--mm-text,#302343);
          font-family: 'DM Sans',sans-serif;
        }

        .activity-session-container {
          max-width: 1100px;
          margin: auto;
        }

        .activity-back-button {
          width: 43px;
          height: 43px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--mm-border,#e9e2f3);
          background: var(--mm-surface,white);
          color: var(--mm-text,#302343);
          padding: 0;
          border-radius: 14px;
          cursor: pointer;
          transition: .25s ease;
        }

        .activity-back-button:hover {
          transform: translateX(-3px);
          border-color: #a78ade;
          background: var(--mm-surface,white);
        }

        .activity-session-heading {
          text-align: center;
          margin: 40px auto 28px;
        }

        .activity-session-icon {
          width: 65px;
          height: 65px;
          margin: auto auto 16px;
          display: grid;
          place-items: center;
          color: white;
          background: linear-gradient(135deg,${activity.color},#d6a4dc);
          border-radius: 21px;
          box-shadow: 0 12px 30px ${activity.color}55;
        }

        .activity-session-heading h1 {
          font-family: 'Manrope',sans-serif;
          font-size: clamp(28px,5vw,42px);
          margin: 0 0 12px;
          color: var(--mm-heading,#29203d);
          font-weight: 800;
        }

        .activity-session-heading p {
          color: var(--mm-muted,#746b85);
          font-size: 15px;
          line-height: 1.7;
          margin: auto;
          max-width: 560px;
        }

        .activity-session-card {
          max-width: 780px;
          margin: auto;
          padding: 35px;
          border-radius: 28px;
          background: var(--mm-surface,rgba(255,255,255,.9));
          border: 1px solid var(--mm-border,#e9e2f3);
          box-shadow: var(--mm-shadow,0 16px 45px rgba(65,43,105,.09));
          text-align: center;
        }

        .activity-timer-label {
          color: var(--mm-muted,#746b85);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 11px;
          font-weight: 800;
        }

        .activity-timer {
          font-family: 'Manrope',sans-serif;
          font-size: clamp(48px,10vw,76px);
          font-weight: 800;
          letter-spacing: -3px;
          margin: 12px 0 25px;
          color: var(--mm-heading,#29203d);
          font-variant-numeric: tabular-nums;
        }

        .activity-progress-track {
          height: 9px;
          width: 100%;
          background: var(--mm-border,#e9e2f3);
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 25px;
        }

        .activity-progress-fill {
          height: 100%;
          border-radius: 20px;
          background: linear-gradient(90deg,#8961d5,#e2a2d0);
          transition: width 1s linear;
        }

        .lady-scene {
          position: relative;
          width: 100%;
          max-width: 390px;
          height: 340px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 25px;
          background:
            radial-gradient(circle at 50% 42%, ${activity.color}28, transparent 65%),
            linear-gradient(145deg,${activity.color}12,rgba(231,165,210,.12));
        }

        .lady-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: ${activity.color}22;
          filter: blur(30px);
          animation: ladyGlow 4s ease-in-out infinite;
        }

        .wellness-lady {
          position: relative;
          z-index: 2;
          width: 260px;
          height: 290px;
          overflow: visible;
          animation: ladyFloat 4s ease-in-out infinite;
          transform-origin: center bottom;
        }

        .lady-active .wellness-lady {
          animation: ladyFloat 3s ease-in-out infinite;
        }

        .lady-body {
          transform-origin: 150px 175px;
          animation: bodyBreath 4s ease-in-out infinite;
        }

        .breathing-lady .lady-body {
          animation-duration: 5s;
        }

        .meditation-lady .lady-body {
          animation-duration: 6s;
        }

        .lady-head {
          transform-origin: 150px 120px;
          animation: gentleHead 5s ease-in-out infinite;
        }

        .lady-left-arm {
          transform-origin: 112px 151px;
          animation: leftHandMove 4s ease-in-out infinite;
        }

        .lady-right-arm {
          transform-origin: 188px 151px;
          animation: rightHandMove 4s ease-in-out infinite;
        }

        .stretch-pose-0 .lady-left-arm,
        .stretch-pose-0 .lady-right-arm {
          animation: shoulderRelax 3s ease-in-out infinite;
        }

        .stretch-pose-1 .lady-head {
          animation: neckStretch 4s ease-in-out infinite;
        }

        .stretch-pose-2 .lady-left-arm {
          animation: stretchLeft 3s ease-in-out infinite;
        }

        .stretch-pose-2 .lady-right-arm {
          animation: stretchRight 3s ease-in-out infinite;
        }

        .stretch-pose-3 .lady-left-arm,
        .stretch-pose-3 .lady-right-arm {
          animation: handRelax 2s ease-in-out infinite;
        }

        .stretch-pose-4 .lady-body {
          animation: bodyBreath 5s ease-in-out infinite;
        }

        .lady-ground-shadow {
          position: absolute;
          z-index: 1;
          bottom: 22px;
          width: 150px;
          height: 18px;
          background: ${activity.color}35;
          filter: blur(10px);
          border-radius: 50%;
          animation: shadowMove 4s ease-in-out infinite;
        }

        .lady-sparkle {
          position: absolute;
          z-index: 3;
          color: ${activity.color};
          font-size: 24px;
          animation: sparkleFloat 3s ease-in-out infinite;
        }

        .sparkle-one {
          top: 45px;
          left: 45px;
        }

        .sparkle-two {
          top: 100px;
          right: 42px;
          animation-delay: .7s;
        }

        .sparkle-three {
          bottom: 75px;
          left: 65px;
          animation-delay: 1.2s;
        }

        .lady-caption {
          position: absolute;
          bottom: 12px;
          z-index: 4;
          font-size: 12px;
          font-weight: 800;
          color: var(--mm-muted,#746b85);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        @keyframes ladyFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes bodyBreath {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.045); }
        }

        @keyframes gentleHead {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(2deg); }
        }

        @keyframes leftHandMove {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(-7deg); }
        }

        @keyframes rightHandMove {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(7deg); }
        }

        @keyframes shoulderRelax {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(-8deg); }
        }

        @keyframes neckStretch {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(-7deg); }
        }

        @keyframes stretchLeft {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(-65deg); }
        }

        @keyframes stretchRight {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(65deg); }
        }

        @keyframes handRelax {
          0%,100% { transform: rotate(0); }
          50% { transform: rotate(12deg); }
        }

        @keyframes shadowMove {
          0%,100% { transform: scaleX(1); opacity:.7; }
          50% { transform: scaleX(.8); opacity:.4; }
        }

        @keyframes sparkleFloat {
          0%,100% { transform: translateY(0) rotate(0); opacity:.5; }
          50% { transform: translateY(-12px) rotate(20deg); opacity:1; }
        }

        @keyframes ladyGlow {
          0%,100% { transform: scale(.9); opacity:.5; }
          50% { transform: scale(1.1); opacity:.9; }
        }

        .activity-instruction {
          min-height: 110px;
          padding: 22px;
          border-radius: 20px;
          background: ${activity.color}12;
          border: 1px solid ${activity.color}35;
          margin-bottom: 27px;
        }

        .activity-step-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 800;
          color: ${activity.color};
          margin-bottom: 10px;
        }

        .activity-instruction h3 {
          color: var(--mm-heading,#29203d);
          font-family: 'Manrope',sans-serif;
          font-size: 17px;
          line-height: 1.6;
          margin: 0;
        }

        .activity-duration-label {
          font-size: 12px;
          font-weight: 800;
          color: var(--mm-muted,#746b85);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 13px;
        }

        .activity-duration-options {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 27px;
        }

        .activity-duration-options button {
          padding: 10px 19px;
          border-radius: 12px;
          border: 1px solid var(--mm-border,#e9e2f3);
          background: transparent;
          color: var(--mm-text,#302343);
          cursor: pointer;
          font-weight: 700;
          transition: .2s ease;
        }

        .activity-duration-options button.selected {
          background: #8961d5;
          border-color: #8961d5;
          color: white;
        }

        .activity-duration-options button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .activity-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .activity-control-primary,
        .activity-control-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px 22px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 14px;
          cursor: pointer;
          transition: .25s ease;
        }

        .activity-control-primary {
          border: none;
          background: linear-gradient(135deg,#8961d5,#ad82df);
          color: white;
          box-shadow: 0 8px 20px #8961d544;
        }

        .activity-control-primary:hover,
        .activity-control-secondary:hover {
          transform: translateY(-2px);
        }

        .activity-control-secondary {
          border: 1px solid var(--mm-border,#e9e2f3);
          background: transparent;
          color: var(--mm-text,#302343);
        }

        .activity-complete {
          padding: 22px 10px;
        }

        .activity-complete-icon {
          width: 75px;
          height: 75px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #80b99b22;
          color: #64a985;
          margin: 0 auto 18px;
        }

        .activity-complete h2 {
          font-family: 'Manrope',sans-serif;
          color: var(--mm-heading,#29203d);
          font-size: 27px;
          margin: 0 0 10px;
        }

        .activity-complete p {
          color: var(--mm-muted,#746b85);
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .activity-session-footer {
          text-align: center;
          color: var(--mm-muted,#746b85);
          font-size: 13px;
          margin: 25px auto 0;
          line-height: 1.7;
        }

        @media (max-width:600px) {
          .activity-session-page {
            padding: 22px 15px;
          }

          .activity-session-heading {
            margin: 32px auto 23px;
          }

          .activity-session-card {
            padding: 25px 17px;
            border-radius: 23px;
          }

          .lady-scene {
            height: 300px;
          }

          .wellness-lady {
            width: 235px;
          }

          .activity-controls {
            flex-direction: column;
          }

          .activity-control-primary,
          .activity-control-secondary {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wellness-lady,
          .lady-glow,
          .lady-sparkle,
          .lady-ground-shadow,
          .lady-body,
          .lady-head,
          .lady-left-arm,
          .lady-right-arm {
            animation: none !important;
          }
        }
      `}</style>

      <div className="activity-session-container">
        <button
          className="activity-back-button"
          onClick={handleBack}
          type="button"
          aria-label="Go back"
          title="Go back"
        >
          <ArrowLeft size={19} />
        </button>

        <header className="activity-session-heading">
          <div className="activity-session-icon">
            <ActiveIcon size={30} />
          </div>

          <h1>{activity.title}</h1>
          <p>{activity.subtitle}</p>
        </header>

        <main className="activity-session-card">
          {!completed ? (
            <>
              <div className="activity-timer-label">
                Your personal wellness session
              </div>

              <div className="activity-timer">
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}
              </div>

              <div className="activity-progress-track">
                <div
                  className="activity-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <AnimatedLady
                activityId={activityId}
                currentStep={currentStep}
                isRunning={isRunning}
              />

              <div className="activity-instruction">
                <div className="activity-step-label">
                  Step {currentStep + 1} of {activity.steps.length}
                </div>

                <h3>{currentInstruction}</h3>
              </div>

              <div className="activity-duration-label">
                Choose your session duration
              </div>

              <div className="activity-duration-options">
                {[2, 5, 10, 15].map((value) => (
                  <button
                    key={value}
                    className={duration === value ? "selected" : ""}
                    disabled={isRunning}
                    onClick={() => handleDurationChange(value)}
                  >
                    {value} min
                  </button>
                ))}
              </div>

              <div className="activity-controls">
                {!isRunning ? (
                  <button
                    className="activity-control-primary"
                    onClick={handleStart}
                  >
                    <Play size={17} />
                    {hasStarted ? "Resume Session" : "Start Session"}
                  </button>
                ) : (
                  <button
                    className="activity-control-primary"
                    onClick={handlePause}
                  >
                    <Pause size={17} />
                    Pause Session
                  </button>
                )}

                <button
                  className="activity-control-secondary"
                  onClick={handleRestart}
                >
                  <RotateCcw size={16} />
                  Restart
                </button>

                <button
                  className="activity-control-secondary"
                  onClick={handleVoiceToggle}
                >
                  {voiceEnabled ? (
                    <>
                      <Volume2 size={17} />
                      Voice On
                    </>
                  ) : (
                    <>
                      <VolumeX size={17} />
                      Voice Off
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="activity-complete">
              <div className="activity-complete-icon">
                <CheckCircle2 size={42} />
              </div>

              <h2>Beautifully Done!</h2>

              <p>
                You completed your {activity.title.toLowerCase()} session.
                Take this peaceful feeling with you into the rest of your day.
              </p>

              <button
                className="activity-control-primary"
                onClick={handleRestart}
              >
                <RotateCcw size={17} />
                Start Again
              </button>
            </div>
          )}
        </main>

        <div className="activity-session-footer">
          <Clock3
            size={15}
            style={{
              verticalAlign: "middle",
              marginRight: 6,
            }}
          />

          {activity.description}

          <br />

          <span>
            <Sparkles
              size={13}
              style={{
                verticalAlign: "middle",
                marginRight: 5,
              }}
            />
            Take your time. There is no pressure to be perfect.
          </span>
        </div>
      </div>
    </div>
  );
}