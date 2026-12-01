<div align="center">

#  CropVeyra AI

### AI-Powered Plant Disease Recognition & Agricultural Assistance

**Understand plant health. Explore AI-powered insights. Make informed next steps.**

[Live Application](https://cropveyra.onrender.com/) · [Project Overview](#-overview) · [Getting Started](#-getting-started) · [Model Results](#-model-performance)
</div>

------------------------------------------------------------------------

##  Overview

**CropVeyra AI** is a bilingual, web-based plant-health support platform that combines deep-learning image classification with an agricultural question-and-answer interface.

Users can upload a plant image and receive a ranked prediction from an **ImageNet-pretrained ResNet-18 model** trained on the **PlantVillage RGB dataset**. The application presents the leading plant/disease category, a confidence score, and alternative predictions. It also provides Bangla and English interface support, an agricultural AI assistant, and browser-local detection history.

Alongside the application, the project explores **semi-supervised learning** through pseudo-label generation and an uncertainty-aware selection and weighting workflow. The goal is to investigate how a limited labeled dataset can be supplemented with carefully screened unlabeled examples.

> **Important:** CropVeyra is an academic decision-support prototype. Its predictions are not a guaranteed diagnosis and must not replace qualified agricultural advice, laboratory testing, or field inspection.

##  Key Features

| Feature                                | Description                                                                                        |
|:---------------------------------------|:---------------------------------------------------------------------------------------------------|
|  Image-based disease recognition     | Classifies uploaded plant images across 38 PlantVillage plant-health classes.                      |
|  ResNet-18 classifier                | Uses ImageNet-pretrained weights and a 38-output classification head.                              |
|  Ranked predictions                  | Displays the leading prediction and available top-three alternatives.                              |
|  Confidence & uncertainty indicators | Returns a softmax score and normalized entropy-related information with an explanatory disclaimer. |
|  Bangla & English                    | Supports bilingual navigation and localized interface labels.                                      |
|  Agricultural AI assistant           | Provides a chat-style interface for follow-up agricultural questions.                              |
|  Detection history                   | Stores previous detection records locally in the browser using IndexedDB.                          |
|  History management                  | Supports reviewing, searching/filtering, viewing, and deleting locally stored records.             |
|  Responsive interface                | Built as a modern web application for accessible interaction across screen sizes.                  |

##  Machine Learning Approach

### Model

- **Architecture:** ResNet-18
- **Initial weights:** ImageNet pretrained
- **Output classes:** 38
- **Input:** RGB image, resized to 224 × 224 pixels
- **Normalization:** ImageNet mean and standard deviation
- **Optimizer:** AdamW
- **Baseline training:** 3 epochs
- **Training environment:** CPU
- **Training batch size:** 32
- **Recorded training augmentation:** Random horizontal flip

The final classification layer of the pretrained ResNet-18 was adapted to produce scores for the 38 target classes.

### Semi-supervised workflow

CropVeyra also experiments with pseudo-labeling:

1.  Train a supervised baseline using the labeled training subset.
2.  Run inference over the unlabeled training subset.
3.  Record each predicted class, its softmax confidence, and entropy.
4.  Apply an uncertainty-aware selection and weighting stage.
5.  Use a subset of selected pseudo-labeled samples alongside labeled data in a preliminary semi-supervised run.

Confidence and entropy are used as reliability-related signals. The exact selection thresholds and weighting equation are not specified here because they were not preserved in the available experiment record.

##  Dataset

The current model pipeline uses the **RGB/color version of PlantVillage**.

| Dataset partition         |     Images | Purpose                                                 |
|:--------------------------|-----------:|:--------------------------------------------------------|
| Labeled training          |      3,923 | Supervised model training                               |
| Unlabeled training        |     35,313 | Pseudo-label generation and semi-supervised experiments |
| Validation                |      4,360 | Model selection and validation monitoring               |
| Held-out test             |     10,709 | Independent final evaluation                            |
| **Total local inventory** | **54,305** | Complete project RGB inventory                          |

The dataset represents **14 plant species**:

Apple, Blueberry, Cherry, Corn (maize), Grape, Orange, Peach, Pepper (bell), Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato.

The 43,596-image official training partition was allocated into labeled training, unlabeled training, and validation subsets. The 10,709-image test partition was retained separately.

**Dataset note:** The project’s local inventory contains 54,305 images. Public distributions may report a slightly different total depending on version. The counts above reflect the project’s local inventory and split manifests.

##  Model Performance

### Supervised ResNet-18 baseline

| Epoch | Training loss | Training accuracy | Validation loss | Validation accuracy |
|------:|--------------:|------------------:|----------------:|--------------------:|
|     1 |        0.4888 |            90.36% |          0.2169 |              94.66% |
|     2 |        0.1305 |            98.01% |          0.1432 |              96.10% |
|     3 |        0.0609 |        **99.08%** |          0.0940 |          **97.73%** |

### Pseudo-label experiment

| Metric                         | Recorded result |
|:-------------------------------|----------------:|
| Unlabeled images processed     |          35,313 |
| Mean prediction confidence     |          0.9522 |
| Mean entropy                   |          0.0595 |
| Pseudo-label audit accuracy    |          97.50% |
| Pseudo-label macro F1-score    |          0.9643 |
| Pseudo-label weighted F1-score |          0.9742 |
| Selected pseudo-labels         |          25,897 |
| Selection rate                 |          73.34% |
| Average reliability            |          0.9705 |
| Average pseudo-label weight    |           0.651 |

### Preliminary semi-supervised run

| Metric                       | Recorded result |
|:-----------------------------|----------------:|
| Labeled examples used        |           3,923 |
| Pseudo-labeled examples used |           3,704 |
| Epochs                       |               1 |
| Batch size                   |              32 |
| Training accuracy            |          99.64% |
| Validation accuracy          |      **97.89%** |
| Validation loss              |          0.0801 |
| Total training loss          |          0.0436 |

**How to interpret these results:** The 97.73% baseline and 97.89% preliminary semi-supervised figures are validation results from the project’s recorded split. They do not establish real-world field accuracy or prove that uncertainty-aware weighting outperforms other approaches. The semi-supervised run was preliminary, lasted one epoch, and used 3,704 pseudo-labeled examples—not the full selected pool of 25,897.

The held-out test partition contains 10,709 images, but a final test-set metric is not included in the retained experiment record. Do not present a final test accuracy until that evaluation has been run and archived.

##  System Architecture

At a high level, the application follows this workflow:

``` text
                 ┌───────────────────────────┐
                 │       User / Farmer       │
                 │  Plant image or question │
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │       React + Vite       │
                 │     Bilingual Web UI     │
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │       Python API         │
                 │    Uvicorn / app.main    │
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │       ResNet-18          │
                 │   38 plant-health classes│
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │ Prediction + Class Map   │
                 │ Top-3, score, entropy    │
                 └─────────────┬─────────────┘
                               │
                               ▼
                 ┌───────────────────────────┐
                 │       React UI           │
                 │ Results and explanation │
                 └───────────────────────────┘

       Browser-local detection records are stored with IndexedDB.
```

### Technology stack

| Layer               | Technology                    |
|:--------------------|:------------------------------|
| Frontend            | React                         |
| Frontend tooling    | Vite                          |
| Navigation          | React Router                  |
| Styling             | CSS                           |
| Icons               | Lucide React                  |
| Language management | React Context API             |
| Backend             | Python application            |
| API server          | Uvicorn                       |
| Deep learning       | PyTorch                       |
| Model               | ImageNet-pretrained ResNet-18 |
| Model checkpoint    | PyTorch `.pth`                |
| Local history       | Browser IndexedDB             |

### Inference artifacts

The inference service uses the following artifacts together:

- `*.pth` — trained model checkpoint.
- `class_mapping.json` — maps model output indices to class names.
- `preprocessing.json` — stores the preprocessing configuration needed for consistent inference.

The backend is designed to load the model once and reuse it for subsequent inference requests.

##  Getting Started

The following instructions describe the development setup recorded for this project. Run commands from the relevant frontend or backend directory.

### Prerequisites

- Python installed
- Node.js and npm installed
- Git installed
- The project source code
- The trained model checkpoint and its matching JSON configuration files

### 1. Clone the repository

``` bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_REPOSITORY_FOLDER>
```

### 2. Configure the backend

Open a terminal in the backend directory and create/activate a virtual environment if your project does not already provide one.

**Windows**

``` bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux**

``` bash
python3 -m venv .venv
source .venv/bin/activate
```

Install the dependencies using the dependency file included in your backend, if present:

``` bash
pip install -r requirements.txt
```

Make sure the model checkpoint, `class_mapping.json`, and `preprocessing.json` are placed where the backend configuration expects them.

Start the API using the recorded application entry point:

``` bash
uvicorn app.main:app --reload --port 8001
```

The local backend was configured on:

``` text
http://127.0.0.1:8001
```

### 3. Configure the frontend

Open another terminal in the frontend directory:

``` bash
npm install
```

Create or update the frontend environment file, typically `.env`, and set the backend base URL:

``` env
VITE_API_BASE_URL=http://127.0.0.1:8001
```

Start the development server:

``` bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

> **Repository-specific note:** Confirm the actual folder names, dependency files, model-artifact paths, and environment-variable requirements in your repository before running these commands. The project report records the backend entry point and frontend API variable, but does not define a complete repository tree or every dependency.

##  Application Workflow

### Plant disease detection

1.  Open the Disease Detection page.
2.  Select a plant image in a supported format (JPG, PNG, or WEBP).
3.  The frontend sends the image to the Python backend.
4.  The backend applies the model’s configured preprocessing.
5.  ResNet-18 generates scores for the 38 supported classes.
6.  The backend maps the outputs to readable plant and disease labels.
7.  The frontend displays the leading prediction, confidence score, and top-three alternatives.
8.  When browser storage is available, the result can be saved to local detection history.

The documented interface uses a configured upload limit of **10 MB**.

### Agricultural assistant

1.  Open the AI Assistant page.
2.  Choose a suggested question or type a question in Bangla or English.
3.  Wait while the interface prepares the response.
4.  Read the response in the chat interface.

The exact assistant model/provider and its knowledge-source configuration are not specified in the project report.

### Detection history

Detection records are stored in **IndexedDB** in the current browser profile. Users can review, search/filter, open, and delete saved records.

History is browser- and device-local; it is not a cloud-synchronized account history. Clearing browser site data may remove these records.

##  Bilingual Experience

CropVeyra supports:

- **English**
- **বাংলা (Bangla)**

The language provider uses React Context API, and the selected language is retained locally when browser storage is available. Localized model labels are used where mappings are available.

##  Privacy & Responsible Use

- Detection history is stored locally in the browser through IndexedDB.
- Local history is not automatically synchronized across devices.
- Uploaded images are processed by the configured backend to generate predictions.
- Do not upload private or sensitive images unless you understand how your deployment handles them.
- A softmax confidence score is a model score—not a calibrated probability that the diagnosis is correct.
- A prediction should be treated as an initial screening suggestion, not as professional agricultural advice.

##  Limitations

CropVeyra is a prototype, and its current scope has important boundaries:

1.  **Curated dataset:** PlantVillage images do not represent every real farm condition, background, lighting situation, camera, or disease stage.
2.  **No completed field validation:** The current reported experiments do not establish performance on Bangladesh field photographs.
3.  **PlantDoc not integrated:** PlantDoc has not been included in the current training or evaluation pipeline.
4.  **Class imbalance:** Some classes have more examples than others, which may affect class-wise performance.
5.  **Preliminary semi-supervised run:** The recorded semi-supervised experiment lasted one epoch and used only a subset of selected pseudo-labels.
6.  **No final test score in the retained record:** The held-out test partition is documented, but its final evaluation metric is not.
7.  **No complete ablation study:** The available evidence does not establish that uncertainty-aware weighting is better than confidence-only selection.
8.  **Uncalibrated confidence:** Softmax scores should not be interpreted as probabilities of correctness.
9.  **Local history:** IndexedDB records remain tied to the current browser/device.
10. **Assistant provenance:** The assistant’s exact underlying model and knowledge-source configuration are not documented in the project report.

##  Roadmap

Potential next steps identified for the project:

- [ ] Run and archive final evaluation on the untouched 10,709-image test partition.
- [ ] Report accuracy, macro F1, weighted F1, and per-class precision/recall.
- [ ] Compare supervised-only, confidence-only pseudo-labeling, and uncertainty-aware weighting.
- [ ] Repeat experiments with multiple random seeds.
- [ ] Investigate confidence calibration using reliability diagrams, expected calibration error, or temperature scaling.
- [ ] Evaluate on PlantDoc or locally collected field images after approval and compatible class mapping.
- [ ] Collect diverse Bangladesh field images across lighting, backgrounds, devices, and disease stages.
- [ ] Expand reviewed Bangla disease names and locally relevant agricultural guidance.
- [ ] Consider secure account-based cloud history if multi-device synchronization becomes necessary.
- [ ] Explore lightweight inference for low-resource devices and intermittent connectivity.

##  Important Model & Experiment Artifacts

The project report identifies these artifacts:

| Artifact                             | Purpose                                                  |
|:-------------------------------------|:---------------------------------------------------------|
| `labeled_train.csv`                  | Labeled training image manifest                          |
| `unlabeled_train.csv`                | Unlabeled training image manifest                        |
| `validation.csv`                     | Validation image manifest                                |
| `test.csv`                           | Held-out test image manifest                             |
| `class_mapping.json`                 | Class label-to-index mapping                             |
| `preprocessing.json`                 | Inference preprocessing configuration                    |
| `best_resnet18_baseline.pth`         | Best recorded supervised baseline checkpoint             |
| `outputs/pseudo_labels_all.csv`      | Pseudo-label predictions for the unlabeled pool          |
| `outputs/selected_pseudo_labels.csv` | Selected pseudo-label subset and reliability information |
| `resnet18_semisup_epoch1.pth`        | Preliminary semi-supervised checkpoint                   |

Large datasets, generated outputs, and model checkpoints may need to be stored outside Git depending on repository size and hosting limits. Do not commit private data, credentials, or secrets.

##  Contributing

Contributions, suggestions, and academic feedback are welcome.

1.  Fork the repository.
2.  Create a feature branch.
3.  Keep changes focused and documented.
4.  Test the affected workflow.
5.  Open a pull request describing the change and its impact.

For changes to model training or evaluation, include the dataset split, checkpoint identity, preprocessing configuration, and evaluation metrics so results can be interpreted and reproduced.

##  References

1.  Mohanty, S. P., Hughes, D. P., & Salathé, M. (2016). *Using Deep Learning for Image-Based Plant Disease Detection.* Frontiers in Plant Science, 7, 1419. https://doi.org/10.3389/fpls.2016.01419
2.  He, K., Zhang, X., Ren, S., & Sun, J. (2016). *Deep Residual Learning for Image Recognition.* CVPR, 770–778. https://doi.org/10.1109/CVPR.2016.90
3.  Singh, D., Jain, N., Jain, P., Kayal, P., Kumawat, S., & Batra, N. (2020). *PlantDoc: A Dataset for Visual Plant Disease Detection.* CoDS COMAD, 249–253. https://doi.org/10.1145/3371158.3371196
4.  PlantVillage Dataset: https://github.com/spMohanty/PlantVillage-Dataset
5.  PyTorch Documentation: https://pytorch.org/docs/stable/
6.  React Documentation: https://react.dev/learn
7.  Vite Documentation: https://vite.dev/guide/

## Project Team

**CropVeyra AI** is an academic project developed by a two-member team from the Department of Computer Science and Engineering, East West University.

### Project Contributors

- **Fahim Abrar Chowdhury** — [GitHub Profile](https://github.com/samifahim07)

- **Nahian Kabir Siam** — [GitHub Profile](https://github.com/nahiansiam)


**Department:** Computer Science and Engineering (CSE)  
**Institution:** East West University

##  License

No open-source license is specified in the project report. Add a `LICENSE` file and update this section before presenting the repository as open source. Until then, all rights remain with the respective project owners and third-party dataset/framework owners.

------------------------------------------------------------------------

<div align="center">

**CropVeyra AI**  
*Bringing accessible AI-powered plant health insights closer to everyone.*

A project focused on accessible AI-powered plant health insights.
</div>
