# Online-polarization
Multilingual ML pipeline for detecting online polarization across 22 languages — binary detection + multi-label type classification using transformer embeddings.
# Bridging Divides

A machine learning framework for detecting and categorizing online polarization
across 22 languages. Built as a two-stage pipeline: first classifying whether a
social media post is polarizing, then — for posts that are — identifying what kind
of polarization it carries (political, religious, racial/ethnic, gender/sexual,
or other).

Sentence-transformer encoders (XLM-RoBERTa-base / MiniLM-L6-v2) convert each post
into a dense embedding, which feeds a Logistic Regression classifier for detection
and a One-vs-Rest classifier bank for multi-label type classification. Thresholds
are tuned per label via precision-recall curves rather than a flat 0.5 cutoff.

**Dataset:** 338 annotated social media posts spanning 22 languages
(Amharic, Arabic, Bengali, Burmese, Chinese, English, German, Hausa, Hindi,
Italian, Khmer, Nepali, Odia, Persian, Polish, Punjabi, Russian, Spanish,
Swahili, Telugu, Turkish, Urdu).

**Results:** 73.5% accuracy / 0.735 macro F1 on binary polarization detection;
0.33 macro F1 on multi-label type classification (imbalanced classes, small
test set — see Limitations).

A companion project site walks through the pipeline, results, and known
limitations, with an in-browser illustrative demo of the decision flow.

## Known limitations
- Test sets are small (68 / 52 examples) relative to 22-language coverage — 
  scores should be read as directional, not statistically robust per language.
- Subtask 2 shows a precision/recall imbalance (high recall, low precision),
  suggesting the classifier over-flags rather than discriminates cleanly.
- `StandardScaler` in Subtask 2 is fit before the train/test split, risking
  mild data leakage.
- The "optimal" detection threshold varies across notebook runs (0.443 / 0.52
  / 0.63) — 0.63 is the value used in the final reported results.

## Tech
XLM-RoBERTa / MiniLM-L6-v2 (sentence-transformers) · scikit-learn (Logistic
Regression, OneVsRestClassifier) · pandas · pickle for model persistence
