import os, sys, json, re, warnings, pickle
warnings.filterwarnings('ignore')

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def main():
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'No text provided'}))
        return

    query = ' '.join(sys.argv[1:])
    processed = preprocess_text(query)

    try:
        with open(os.path.join(os.path.dirname(__file__), 'model.pkl'), 'rb') as f:
            data = pickle.load(f)
        vectorizer = data['vectorizer']
        model_cat = data['model_cat']
        model_sub = data['model_sub']

        X = vectorizer.transform([processed])
        cat = model_cat.predict(X)[0]
        sub = model_sub.predict(X)[0]
        print(json.dumps({'category': cat, 'subcategory': sub}))
    except Exception as e:
        from classifier import add_examples, prepare_training_data
        from sklearn.feature_extraction.text import TfidfVectorizer
        from sklearn.linear_model import LogisticRegression

        add_examples()
        train_texts, train_cats, train_subs = prepare_training_data()

        vectorizer = TfidfVectorizer(max_features=3000, ngram_range=(1, 3), min_df=1)
        X_train = vectorizer.fit_transform(train_texts)

        model_cat = LogisticRegression(max_iter=1000, random_state=42, C=2.0)
        model_cat.fit(X_train, train_cats)

        model_sub = LogisticRegression(max_iter=1000, random_state=42, C=2.0)
        model_sub.fit(X_train, train_subs)

        os.makedirs(os.path.dirname(__file__), exist_ok=True)
        with open(os.path.join(os.path.dirname(__file__), 'model.pkl'), 'wb') as f:
            pickle.dump({'vectorizer': vectorizer, 'model_cat': model_cat, 'model_sub': model_sub}, f)

        X = vectorizer.transform([processed])
        cat = model_cat.predict(X)[0]
        sub = model_sub.predict(X)[0]
        print(json.dumps({'category': cat, 'subcategory': sub}))

if __name__ == '__main__':
    main()
