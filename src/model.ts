export type Side='bilateral'|'right'|'left';
export interface Exercise {id:string;name:string;muscles:string[];type:'bilateral'|'unilateral';description?:string}
export interface RoutineExercise {exerciseId:string;order:number;sets:number;reps:string;rest:number;notes?:string}
export interface Routine {id:string;name:string;description:string;exercises:RoutineExercise[];createdAt:string;updatedAt:string}
export interface SetRecord {number:number;side:Side;weight:number|null;reps:number|null;done:boolean;notes?:string}
export interface WorkoutExercise {exerciseId:string;name:string;type:'bilateral'|'unilateral';prescribedSets:number;targetReps:string;rest:number;notes?:string;reference:{bilateral:number|null;right:number|null;left:number|null};sets:SetRecord[];success:boolean}
export interface Workout {id:string;routineId:string;routineName:string;startedAt:string;completedAt?:string;status:'active'|'completed';notes:string;exercises:WorkoutExercise[]}
