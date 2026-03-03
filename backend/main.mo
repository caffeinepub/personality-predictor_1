import Time "mo:core/Time";
import Array "mo:core/Array";
import Text "mo:core/Text";
import List "mo:core/List";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type PersonalityTraits = {
    openness : Nat;
    conscientiousness : Nat;
    extraversion : Nat;
    agreeableness : Nat;
    neuroticism : Nat;
  };

  type Prediction = {
    text : Text;
    traits : PersonalityTraits;
    timestamp : Time.Time;
  };

  let predictionsList = List.empty<Prediction>();

  func analyzeText(text : Text) : PersonalityTraits {
    let words = text.toArray();
    let openness = words.size() % 100;
    let conscientiousness = (text.size() * 2) % 100;
    let extraversion = if (Text.compare(text, "E") == #less) { 75 } else { 35 };
    let agreeableness = (text.size() * 3) % 100;
    let neuroticism = (text.size() * 7) % 100;

    {
      openness;
      conscientiousness;
      extraversion;
      agreeableness;
      neuroticism;
    };
  };

  public shared ({ caller }) func predictPersonality(text : Text) : async PersonalityTraits {
    let traits = analyzeText(text);
    let prediction : Prediction = {
      text;
      traits;
      timestamp = Time.now();
    };
    predictionsList.add(prediction);
    traits;
  };

  public query ({ caller }) func getPredictionHistory() : async [Prediction] {
    predictionsList.toArray();
  };
};
