import os
import re
import csv
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
GOV_TS_PATH = os.path.join(PROJECT_DIR, 'data', 'govResources.ts')
TRAIN_TS_PATH = os.path.join(PROJECT_DIR, 'data', 'trainingData.ts')
CSV_PATH = os.path.join(BASE_DIR, 'government_dataset.csv')


def parse_ts_objects(content):
    entries = []
    depth = 0
    start = -1
    for i, ch in enumerate(content):
        if ch == '{':
            if depth == 0:
                start = i
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0 and start >= 0:
                block = content[start:i+1]
                entry = parse_single_object(block)
                if entry:
                    entries.append(entry)
                start = -1
    return entries


def parse_single_object(block):
    entry = {}
    inner = block.strip()
    if inner.startswith('{') and inner.endswith('}'):
        inner = inner[1:-1]
    pairs = extract_all_pairs(inner)
    for key, val in pairs:
        entry[key] = val
    return entry


def extract_all_pairs(text):
    pairs = []
    i = 0
    length = len(text)
    while i < length:
        while i < length and text[i] in ' \t\n\r,':
            i += 1
        if i >= length:
            break
        key_start = i
        while i < length and (text[i].isalnum() or text[i] == '_'):
            i += 1
        if key_start == i:
            i += 1
            continue
        key = text[key_start:i]
        while i < length and text[i] in ' \t\n\r':
            i += 1
        if i >= length or text[i] != ':':
            continue
        i += 1
        while i < length and text[i] in ' \t\n\r':
            i += 1
        if i >= length:
            break
        if text[i] in ("'", '"'):
            quote = text[i]
            i += 1
            val_start = i
            while i < length:
                if text[i] == '\\':
                    i += 2
                    continue
                if text[i] == quote:
                    break
                i += 1
            val = text[val_start:i]
            if i < length:
                i += 1
        else:
            val_start = i
            while i < length and text[i] not in ',}\n\r':
                i += 1
            val = text[val_start:i].strip().rstrip(',').strip()
        pairs.append((key, val))
    return pairs


def map_gov_level(source):
    s = source.lower() if source else ''
    if any(kw in s for kw in ['psu', 'public sector', 'limited']):
        return 'psu'
    if any(kw in s for kw in ['regulatory', 'regulator', 'board']):
        if any(kw in s for kw in ['rbi', 'sebi', 'trai', 'irdai', 'nabard', 'sidbi', 'ibbi', 'pfrda']):
            return 'regulatory'
    if any(kw in s for kw in ['autonomous', 'foundation', 'council', 'aicte', 'ugc', 'ncte', 'cbse', 'ncert', 'nios', 'icar', 'icmr']):
        return 'autonomous'
    if any(kw in s for kw in ['statutory', 'commission']):
        return 'statutory'
    if 'semi' in s or 'private' in s:
        return 'semi_government'
    if any(kw in s for kw in ['ministry', 'department', 'government', 'central']):
        return 'central'
    if 'state' in s:
        return 'state'
    return 'central'


def to_title(s):
    if not s:
        return 'Others'
    return s.capitalize()


def gov_resource_to_row(entry):
    sub = entry.get('subcategory', 'others')
    cat = entry.get('category', 'scheme')
    source = entry.get('source', '')
    description = entry.get('description', '')
    eligibility = entry.get('eligibility', '')
    salary = entry.get('salaryOrGrants', '')
    deadline = entry.get('deadline', '')
    rich_desc = description
    if eligibility:
        rich_desc += ' | Eligibility: ' + eligibility
    if salary:
        rich_desc += ' | Benefits: ' + salary
    if deadline:
        rich_desc += ' | Deadline: ' + deadline
    return {
        'url': entry.get('url', '').strip(),
        'title': entry.get('name', '').strip(),
        'description': rich_desc.strip(),
        'primary_category': to_title(sub),
        'secondary_category': to_title(cat),
        'country': 'India',
        'gov_level': map_gov_level(source),
    }


def training_to_row(entry, idx):
    text = entry.get('text', '')
    cat = entry.get('category', 'scheme')
    sub = entry.get('subcategory', 'others')
    return {
        'url': f'training-example-{idx:04d}',
        'title': f'Training Example - {cat}/{sub}',
        'description': text,
        'primary_category': to_title(sub),
        'secondary_category': to_title(cat),
        'country': 'India',
        'gov_level': 'training',
    }


def read_csv(filepath):
    rows = []
    with open(filepath, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            rows.append(row)
    return rows


def write_csv(filepath, rows, fieldnames):
    with open(filepath, 'w', encoding='utf-8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(row)


def main():
    print('=' * 70)
    print('DATASET UPDATE - Adding govResources.ts and trainingData.ts entries')
    print('=' * 70)

    with open(GOV_TS_PATH, 'r', encoding='utf-8') as f:
        gov_ts_content = f.read()
    with open(TRAIN_TS_PATH, 'r', encoding='utf-8') as f:
        train_ts_content = f.read()

    all_objects = parse_ts_objects(gov_ts_content)
    gov_entries = [o for o in all_objects if 'url' in o and o.get('url')]
    print(f'\nParsed {len(all_objects)} total objects from govResources.ts')
    print(f'Entries with URLs: {len(gov_entries)}')

    training_objects = parse_ts_objects(train_ts_content)
    training_entries = [o for o in training_objects if 'text' in o]
    print(f'Parsed {len(training_entries)} entries from trainingData.ts')

    existing_rows = read_csv(CSV_PATH)
    print(f'Existing CSV has {len(existing_rows)} rows')

    existing_urls = set()
    for row in existing_rows:
        url = row.get('url', '').strip().lower()
        if url:
            existing_urls.add(url)

    new_gov_rows = []
    seen_new_urls = set()
    for entry in gov_entries:
        url = entry.get('url', '').strip().lower()
        if not url:
            continue
        if url in existing_urls or url in seen_new_urls:
            continue
        seen_new_urls.add(url)
        row = gov_resource_to_row(entry)
        new_gov_rows.append(row)

    print(f'New unique gov resources to add: {len(new_gov_rows)}')

    new_training_rows = []
    for idx, entry in enumerate(training_entries):
        row = training_to_row(entry, idx + 1)
        new_training_rows.append(row)
    print(f'Training examples to add: {len(new_training_rows)}')

    fieldnames = ['url', 'title', 'description', 'primary_category', 'secondary_category', 'country', 'gov_level']
    all_rows = existing_rows + new_gov_rows + new_training_rows
    write_csv(CSV_PATH, all_rows, fieldnames)
    print(f'\nUpdated CSV written with {len(all_rows)} total rows')
    print(f'  Existing: {len(existing_rows)}')
    print(f'  Added from govResources: {len(new_gov_rows)}')
    print(f'  Added from trainingData: {len(new_training_rows)}')

    counts = {'Scheme': 0, 'Job': 0}
    subs = {'Education': 0, 'Health': 0, 'Agriculture': 0, 'Others': 0}
    for r in new_gov_rows:
        cat = r.get('secondary_category', '')
        sub = r.get('primary_category', '')
        if cat in counts:
            counts[cat] += 1
        if sub in subs:
            subs[sub] += 1
    print(f'\nNew gov resources by category: {counts}')
    print(f'New gov resources by subcategory: {subs}')

    if new_gov_rows:
        print('\nSample of new entries:')
        for r in new_gov_rows[:5]:
            print(f'  [{r["secondary_category"]}/{r["primary_category"]}] {r["url"]} - {r["title"]}')
        print(f'  ... and {len(new_gov_rows)-5} more')


if __name__ == '__main__':
    main()
