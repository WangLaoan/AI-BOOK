This book grew from a single conviction: machine learning is not magic, and it is not a black box. Every algorithm in these pages has a mathematical foundation that can be understood from first principles. Every result can be traced to a concrete assumption about how the world works. The goal of this book is to make those foundations visible — and to connect them to the AI revolution that is reshaping science, industry, and society.


### Who This Book Is For


This book is written for university students in computer science, data science, and related fields who have completed introductory programming and have some exposure to calculus and linear algebra. We develop the mathematical background needed from scratch in Chapters 2–4, but these chapters assume mathematical maturity: comfort with symbols, willingness to follow a derivation, ability to connect abstract formulas to concrete computation.


No prior machine learning experience is assumed. We begin at the beginning.


### How to Read This Book


The 26 chapters are organized into five parts:


**Part I: Foundations (Chapters 1–4)**
What is machine learning? What mathematical language does it speak? Chapter 1 provides the big picture; Chapters 2–4 develop the linear algebra, probability, and calculus that underlie every subsequent algorithm.


**Part II: Classical Learning (Chapters 5–13)**
The core supervised learning algorithms: linear regression, regularization, logistic regression, model evaluation, decision trees, ensemble methods, SVMs, unsupervised learning, and dimensionality reduction. These methods remain in widespread production use today.


**Part III: Deep Learning (Chapters 14–18)**
From the perceptron to fully modern deep learning infrastructure: perceptrons, neural networks, backpropagation, convolutional networks, recurrent networks, and the training techniques (batch normalization, dropout, residual connections, Adam) that make very deep networks trainable.


**Part IV: Modern NLP and Language Models (Chapters 19–21)**
The revolution in natural language processing: word embeddings, the Transformer, and large language models. This part explains how GPT and BERT work and why they are so powerful.


**Part V: Advanced Topics (Chapters 22–26)**
Practical ML, reinforcement learning, generative models, ethical AI, and the current frontier.


### Two Threads


Two recurring projects run across the chapters, providing continuity and concrete grounding:


**Thread A — House Price Prediction** (introduced Chapter 5, completed Chapter 22): A dataset of 500 houses with 4 features grows to 25 features, then engineered to 30+ features. We track RMSE as we apply every major algorithm, ending at 21,200 USD with feature-engineered XGBoost — a 38% improvement over the initial linear model.


**Thread B — Movie Sentiment Analysis** (introduced Chapter 7, completed Chapter 21): An IMDb review classifier starts at 85% accuracy with bag-of-words and logistic regression. Word embeddings, LSTMs, the Transformer, and BERT fine-tuning bring it to 96.1% — tracking 10 years of NLP progress in 7 chapters.


### A Note on Exercises


Every chapter contains exercises in three categories: **Concept Check** (verify your understanding of the core ideas), **Application Problems** (apply the ideas to new settings), and **Think Deeper** (open-ended questions that connect ideas across chapters or challenge common assumptions). Full solutions are provided for all exercises.


### What This Book Is Not


This is not a deep learning engineering guide. We do not cover PyTorch or TensorFlow syntax, GPU clusters, or production deployment systems. For those topics, excellent online resources exist. This book focuses on the ideas, not the implementations.


---


## Table of Contents


**Chapter 1**: What Is Machine Learning?
**Chapter 2**: Linear Algebra Essentials
**Chapter 3**: Probability and Statistics
**Chapter 4**: Calculus and Optimization
**Chapter 5**: Linear Regression — Learning a Continuous Function *(Thread A: A1)*
**Chapter 6**: Regularization — Controlling Model Complexity *(Thread A: A2)*
**Chapter 7**: Classification — From Regression to Decisions *(Thread B: B1)*
**Chapter 8**: Model Evaluation — Measuring What Matters
**Chapter 9**: Decision Trees — Learning Piecewise Rules *(Thread A: A3)*
**Chapter 10**: Ensemble Methods — The Wisdom of Many Models *(Thread A: A4)*
**Chapter 11**: Support Vector Machines
**Chapter 12**: Unsupervised Learning — Finding Structure Without Labels
**Chapter 13**: Dimensionality Reduction
**Chapter 14**: The Perceptron and the Limits of Linear Models
**Chapter 15**: Multi-Layer Networks and Backpropagation *(Thread A: A5)*
**Chapter 16**: Convolutional Neural Networks
**Chapter 17**: Recurrent Networks and LSTMs *(Thread B: B3)*
**Chapter 18**: Training Deep Networks — Tricks of the Trade
**Chapter 19**: Word Embeddings — Language as Geometry *(Thread B: B2)*
**Chapter 20**: The Transformer *(Thread B: B4)*
**Chapter 21**: Large Language Models *(Thread B: B5)*
**Chapter 22**: Practical Machine Learning *(Thread A: A6)*
**Chapter 23**: Reinforcement Learning — Learning from Rewards
**Chapter 24**: Generative Models — GANs, VAEs, and Diffusion
**Chapter 25**: Ethical AI — Fairness, Interpretability, and Responsibility
**Chapter 26**: The Future — Foundation Models, Multimodal AI, and Open Questions


---


*"A word is characterized by the company it keeps."*
— John Rupert Firth (1957), the distributional hypothesis that underlies word embeddings


*"It seems probable that once the machine thinking method had started, it would not take long to outstrip our feeble powers."*
— Alan Turing (1951)

© Socratopia — socratopia.appNext →What Is Machine Learning? The Learning Paradigm•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier