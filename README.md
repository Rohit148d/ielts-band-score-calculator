# IELTS Band Score Calculator

A lightweight, free, offline-friendly calculator for the overall IELTS band from the four individual skill bands. Works for Academic and General Training when the four section band scores are known.

For additional exam preparation, visit [IELTS Studio](https://theieltsstudio.com/). This project is an independent resource, not an official IELTS product.

## Use it

1. Download or clone this repository.
2. Open `index.html` in a browser (keep `calculator.js` in the same folder).
3. Select Listening, Reading, Writing and Speaking scores from 0 to 9 in half-band steps.

No installation, login or internet connection is required for calculation.

## Scoring logic

The four bands are averaged and rounded to the nearest 0.5, with quarter-band ties rounded upward. [Official IELTS scoring guide](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail).

| Listening | Reading | Writing | Speaking | Overall |
|---:|---:|---:|---:|---:|
| 7 | 6.5 | 6 | 7.5 | 7.0 |
| 6 | 6 | 6 | 7 | 6.5 |
| 6 | 6 | 6 | 6.5 | 6.0 |
| 8 | 8 | 7 | 8 | 8.0 |

This is not a raw-mark conversion, a writing/speaking assessment or an official score report.

## Files and tests

- `index.html`: browser interface
- `calculator.js`: calculation and validation
- `test.js`: automated boundary and rounding tests (`node test.js`)

Suggestions or corrections are welcome through GitHub Issues.
