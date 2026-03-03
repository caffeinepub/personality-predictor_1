import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PersonalityTraits {
    conscientiousness: bigint;
    neuroticism: bigint;
    agreeableness: bigint;
    extraversion: bigint;
    openness: bigint;
}
export type Time = bigint;
export interface Prediction {
    traits: PersonalityTraits;
    text: string;
    timestamp: Time;
}
export interface backendInterface {
    getPredictionHistory(): Promise<Array<Prediction>>;
    predictPersonality(text: string): Promise<PersonalityTraits>;
}
