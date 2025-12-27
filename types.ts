
export interface Hint {
  level: number;
  hint: string;
}

export interface Feedback {
  on_correct: string;
  on_incorrect: string;
}

export interface Unlock {
  unlocks_scene_id: string;
  unlock_code_generated: string;
}

export interface PuzzleData {
  question: string;
  answer_format_hint: string;
  assets_needed: string[];
}

export interface Puzzle {
  puzzle_id: string;
  type: string;
  story_anchor: string;
  learning_anchor: string;
  mechanic: string;
  prompt_to_student: string;
  data: PuzzleData;
  correct_answer: string;
  validation_rule: "exact" | "case_insensitive" | "regex" | "numeric_range";
  answer_explanation: string;
  hint_system: Hint[];
  feedback: Feedback;
  unlock: Unlock;
}

export interface Hotspot {
  x: number; // 0-1 percentage
  y: number; // 0-1 percentage
  w: number;
  h: number;
}

export interface InteractiveObject {
  id: string;
  name: string;
  description: string;
  reveals_hint_if_needed?: boolean;
  hotspot?: Hotspot;
  on_click?: {
    type: "reveal_hint" | "start_puzzle" | "collect_item";
    payload_ref: string;
  };
}

export interface Asset {
  asset_id: string;
  asset_type: "image" | "animation" | "sound";
  usage: string;
  generation_prompt: string;
}

export interface Scene {
  scene_id: string;
  scene_title: string;
  narrative_text: string;
  goal: string;
  ui?: {
    layout: "map_or_room_view" | "grid";
    background_asset_ref: string;
    puzzle_modal_style?: string;
  };
  assets?: Asset[];
  interactive_objects: InteractiveObject[];
  puzzles: Puzzle[];
  teacher_notes: {
    common_misconceptions: string[];
    differentiation: {
      support: string;
      extension: string;
    };
  };
}

export interface Story {
  setting: string;
  premise: string;
  tone: "mystery" | "adventure" | "sci-fi" | "fantasy" | "realistic";
  characters: {
    name: string;
    role: string;
    motivation: string;
  }[];
}

export interface EscapeRoomGame {
  title: string;
  mode_detected: "MODE_A" | "MODE_B";
  target_grade: string;
  subject_format: "single_discipline" | "interdisciplinary";
  subjects: string[];
  topics: string[];
  learning_objectives: string[];
  duration_minutes: number;
  player_format: "individual" | "group";
  difficulty: "easy" | "medium" | "hard";
  story: Story;
  game_flow: Scene[];
  finale: {
    final_challenge: string;
    final_code: string;
    closure_text: string;
  };
  teacher_dashboard_outputs: {
    answer_key: boolean;
    learning_objective_mapping: boolean;
    time_on_task_log: boolean;
    hint_usage_log: boolean;
    student_responses_export: string;
  };
}
