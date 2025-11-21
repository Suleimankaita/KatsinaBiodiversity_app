// import React, { useState, useEffect, useCallback } from "react";
// import {
//   View,
//   Image,
//   Text,
//   ScrollView,
//   StyleSheet,
//   ActivityIndicator,
//   TouchableOpacity,
// } from "react-native";
// import * as ImageManipulator from "expo-image-manipulator";
// import * as Speech from "expo-speech";

// // TensorFlow.js
// import * as tf from "@tensorflow/tfjs";
// import "@tensorflow/tfjs-react-native";
// import * as mobilenet from "@tensorflow-models/mobilenet";
// import { decodeJpeg } from "@tensorflow/tfjs-react-native";

// export default function App({ uri }) {
//   const [model, setModel] = useState(null);
//   const [image, setImage] = useState(null);
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showHausa, setShowHausa] = useState(true);

//   // 🔹 Load TensorFlow model
//   useEffect(() => {
//     const loadModel = async () => {
//       await tf.ready();
//       await tf.setBackend("rn-webgl");
//       const m = await mobilenet.load();
//       setModel(m);
//     };
//     loadModel();
//   }, []);

//   // 🔹 Convert Image URI → Tensor
//   const imageToTensor = useCallback(async (uri) => {
//     const manipResult = await ImageManipulator.manipulateAsync(
//       uri,
//       [{ resize: { width: 224, height: 224 } }],
//       { base64: true }
//     );
//     const imgB64 = manipResult.base64;
//     const imgBuffer = tf.util.encodeString(imgB64, "base64").buffer;
//     const raw = new Uint8Array(imgBuffer);
//     return decodeJpeg(raw);
//   }, []);

//   // 🔹 Fetch English Wikipedia summary
//   const fetchWikipediaInfo = useCallback(async (name) => {
//     try {
//       const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
//         name.split(",")[0].trim()
//       )}`;
//       const res = await fetch(url);
//       if (!res.ok) return { description: "No description available." };
//       const data = await res.json();
//       return { description: data.extract || "No description found." };
//     } catch (e) {
//       console.error("English Wikipedia fetch error:", e);
//       return { description: "No description available." };
//     }
//   }, []);

//   // 🔹 Fetch Hausa Wikipedia summary
//   const fetchHausaWiki = useCallback(async (name) => {
//     try {
//       const url = `https://ha.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
//         name.split(",")[0].trim()
        
//       )}`;
//       const res = await fetch(url);
//       if (!res.ok) return null;
//       const data = await res.json();
//       return {
//         hausaName: data.title,
//         hausaDescription: data.extract || "No description available.",
//       };
//     } catch (e) {
//       console.error("Hausa Wikipedia fetch error:", e);
//       return null;
//     }
//   }, []);

//   // 🔹 Analyze image
//   const analyzeImage = useCallback(
//     async (uri) => {
//       if (!model) return;
//       setLoading(false);
//       try {
//         const tensor = await imageToTensor(uri);
//         const preds = await model.classify(tensor);
//         const best = preds.reduce((max, p) =>
//           p.probability > max.probability ? p : max
//         );

//         // Try Hausa first
//         const haData = await fetchHausaWiki(best.className);
//         let enData = null;
//         if (!haData) {
//           enData = await fetchWikipediaInfo(best.className);
//         }

//         setPrediction({
//           englishName: best.className,
//           hausaName: haData?.hausaName || best.className,
//           scientificName: best.className,
//           englishDescription: enData?.description || best.className,
//           hausaDescription: haData?.hausaDescription || enData?.description || best.className,
//           probability: best.probability,
//         });

//         setImage(uri);
//       } catch (e) {
//         console.error("Analyze error:", e);
//       } finally {
//         setLoading(true);
//       }
//     },
//     [model, imageToTensor, fetchWikipediaInfo, fetchHausaWiki]
//   );

//   useEffect(() => {
//     if (uri) analyzeImage(uri);
//   }, [uri, analyzeImage]);

//   // 🔹 Speak result
//   const speakPrediction = (p) => {
//     if (!p) return;
//     const textToRead = showHausa
//       ? `Sunan Hausa: ${p.hausaName}. Bayani: ${p.hausaDescription}`
//       : `English: ${p.englishName}. Description: ${p.englishDescription}`;
//     Speech.speak(textToRead, { language: showHausa ? "ha" : "en" });
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {image && (
//         <View style={styles.imageWrapper}>
//           <Image source={{ uri: image }} style={styles.image} />
//         </View>
//       )}

//       {!loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

//       {prediction && loading && (
//         <View style={styles.resultBox}>
//           <Text style={styles.header}>Best Match:</Text>
//           <Text style={styles.predText}>
//             🏷 English: {prediction.englishName} ({(prediction.probability * 100).toFixed(2)}%)
//           </Text>
//           <Text style={styles.predText}>🌍 Hausa: {prediction.hausaName}</Text>
//           <Text style={styles.predText}>🔬 Scientific: {prediction.scientificName}</Text>

//           <TouchableOpacity
//             onPress={() => setShowHausa(!showHausa)}
//             style={styles.toggleButton}
//           >
//             <Text style={styles.btnText}>
//               {showHausa ? "Show English Description" : "Show Hausa Description"}
//             </Text>
//           </TouchableOpacity>

//           <Text style={styles.descText}>
//             📖 {showHausa ? prediction.hausaDescription : prediction.englishDescription}
//           </Text>

//           <TouchableOpacity onPress={() => speakPrediction(prediction)} style={styles.speakButton}>
//             <Text style={styles.btnText}>🔊 Read Aloud</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { minHeight: "100%", backgroundColor: "#fff", padding: 16 },
//   imageWrapper: { alignItems: "center", marginTop: 20 },
//   image: { width: 250, height: 250, borderRadius: 10 },
//   resultBox: { marginTop: 20, width: "100%", marginBottom: 20 },
//   header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
//   predText: { fontSize: 16, fontWeight: "600", marginTop: 4 },
//   descText: { fontSize: 14, color: "#333", marginTop: 10, lineHeight: 20 },
//   speakButton: { marginTop: 10, backgroundColor: "#007AFF", padding: 10, borderRadius: 6, alignItems: "center" },
//   toggleButton: { marginTop: 10, backgroundColor: "#FF9500", padding: 10, borderRadius: 6, alignItems: "center" },
//   btnText: { color: "white", fontWeight: "600" },
// });import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Image,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import * as ImageManipulator from "expo-image-manipulator";
import * as Speech from "expo-speech";
import Loading from "../Loader/loader";
// TensorFlow.js
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native";
import * as mobilenet from "@tensorflow-models/mobilenet";
import { decodeJpeg } from "@tensorflow/tfjs-react-native";
import { useState, useEffect, useCallback } from "react";

export default function App({ uri }) {
  const [model, setModel] = useState(null);
  const [image, setImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showHausa, setShowHausa] = useState(true);

  // load TF model
  useEffect(() => {
    const loadModel = async () => {
      try {
        await tf.ready();
        try {
          await tf.setBackend("rn-webgl");
        } catch {
          await tf.setBackend("cpu");
        }
        const m = await mobilenet.load();
        setModel(m);
      } catch (err) {
        console.error("Failed to load TF model:", err);
      }
    };
    loadModel();
  }, []);

  // convert image uri -> tensor
  const imageToTensor = useCallback(async (uri) => {
    const manipResult = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 224, height: 224 } }],
      { base64: true }
    );
    const imgB64 = manipResult.base64;
    const imgBuffer = tf.util.encodeString(imgB64, "base64").buffer;
    const raw = new Uint8Array(imgBuffer);
    return decodeJpeg(raw);
  }, []);

  // fetch English description from Wikipedia
  const fetchWikipediaInfo = useCallback(async (name) => {
    try {
      const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        name.split(",")[0].trim()
      )}`;
      const res = await fetch(url);
      if (!res.ok) return { description: "No description available." };
      const data = await res.json();
      return { description: data.extract || "No description found." };
    } catch (e) {
      console.error("Wikipedia fetch error:", e);
      return { description: "No description available." };
    }
  }, []);

  // ✅ stronger cleanText
  const cleanText = (text) => {
    if (!text || typeof text !== "string") return text;
    try {
      let decoded = decodeURIComponent(text.replace(/\+/g, " "));
      decoded = decoded.replace(/%20/g, " "); // force remove %20
      decoded = decoded.replace(/\b20\b/g, ""); // remove stray 20s
      decoded = decoded.replace(/\s{2,}/g, " ").trim(); // collapse spaces
      return decoded;
    } catch {
      return text;
    }
  };

  // ✅ Google first, MyMemory fallback
  const translateToHausa = useCallback(async (text) => {
    try {
      // Google Translate first
      const gRes = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ha&dt=t&q=${encodeURIComponent(
          text
        )}`
      );
      const gData = await gRes.json();
      let raw = gData?.[0]?.map((t) => t[0]).join(" ") || "";

      if (!raw) {
        // fallback: MyMemory
        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
            text
          )}&langpair=en|ha`
        );
        const data = await res.json();
        raw =
          data?.responseData?.translatedText ||
          data?.matches?.[0]?.translation ||
          text;
      }

      return cleanText(raw);
    } catch (err) {
      console.error("Translation error:", err);
      return text;
    }
  }, []);

  // translate long text in chunks
  const translateLongText = useCallback(
    async (text) => {
      if (!text) return "";
      const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
      const maxChunk = 500;
      let buffer = "";
      let translated = "";

      for (const s of sentences) {
        const trimmed = s.trim();
        if (!trimmed) continue;

        if ((buffer + " " + trimmed).length > maxChunk) {
          const t = await translateToHausa(buffer.trim());
          translated += cleanText(t) + " ";
          buffer = trimmed;
        } else {
          buffer = buffer ? buffer + " " + trimmed : trimmed;
        }
      }

      if (buffer) {
        const t = await translateToHausa(buffer.trim());
        translated += cleanText(t) + " ";
      }

      return cleanText(translated.trim());
    },
    [translateToHausa]
  );

  // analyze image
  const analyzeImage = useCallback(
    async (uri) => {
      if (!model) return;
      // setLoading(true);
      try {
        const tensor = await imageToTensor(uri);
        const preds = await model.classify(tensor);
        if (!preds || preds.length === 0) throw new Error("No predictions");

        const best = preds.reduce((max, p) =>
          p.probability > max.probability ? p : max
        );

        const enData = await fetchWikipediaInfo(best.className);
        const hausaName = await translateToHausa(best.className);
        const hausaDescription = await translateLongText(
          enData.description || ""
        );

        setPrediction({
          englishName: best.className,
          hausaName,
          scientificName: best.className,
          englishDescription: enData.description,
          hausaDescription,
          probability: best.probability,
        });

        setImage(uri);
      } catch (e) {
        console.error("Analyze error:", e);
      } finally {
        setLoading(false);
      }
    },
    [model, imageToTensor, fetchWikipediaInfo, translateToHausa, translateLongText,loading]
  );

  useEffect(() => {
    if (uri) analyzeImage(uri);
  }, [uri, analyzeImage]);

  // speak result aloud
  const speakPrediction = (p) => {
    if (!p) return;
    const textToRead = showHausa
      ? `Sunan Hausa: ${p.hausaName}. Bayani: ${p.hausaDescription}`
      : `English: ${p.englishName}. Description: ${p.englishDescription}`;
    Speech.speak(textToRead, { language: showHausa ? "ha" : "en" });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {image && (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
      )}

{loading && (
        <View style={styles.loaderWrapper}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ marginTop: 10, fontSize: 16, color: "#333" }}>
            Analyzing...
          </Text>
        </View>
      )}
      {prediction && !loading && (
        <View style={styles.resultBox}>
          <Text style={styles.header}>Best Match:</Text>
          <Text style={styles.predText}>
            🏷 English: {prediction.englishName} (
            {(prediction.probability * 100).toFixed(2)}%)
          </Text>
          <Text style={styles.predText}>🌍 Hausa: {prediction.hausaName}</Text>
          <Text style={styles.predText}>
            🔬 Scientific: {prediction.scientificName}
          </Text>

          <TouchableOpacity
            onPress={() => setShowHausa(!showHausa)}
            style={styles.toggleButton}
          >
            <Text style={styles.btnText}>
              {showHausa
                ? "Show English Description"
                : "Show Hausa Description"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.descText}>
            📖{" "}
            {showHausa
              ? prediction.hausaDescription
              : prediction.englishDescription}
          </Text>

          <TouchableOpacity
            onPress={() => speakPrediction(prediction)}
            style={styles.speakButton}
          >
            <Text style={styles.btnText}>🔊 Read Aloud</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: "100%", backgroundColor: "#fff", padding: 16 },
  imageWrapper: { alignItems: "center", marginTop: 20 },
  image: { width: 250, height: 250, borderRadius: 10 },
  resultBox: { marginTop: 20, width: "100%", marginBottom: 20 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  predText: { fontSize: 16, fontWeight: "600", marginTop: 4 },
  descText: { fontSize: 14, color: "#333", marginTop: 10, lineHeight: 20 },
  speakButton: {
    marginTop: 10,
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  toggleButton: {
    marginTop: 10,
    backgroundColor: "#FF9500",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "600" },
});
