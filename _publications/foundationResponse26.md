---
title:          "Foundation models for predicting human responses: When do they help, and how do they compare with conventional models?"
project_name:   "Foundation Response Models"
project_summary: "This project evaluates when foundation models help predict human responses and how their performance compares with conventional models."
abstract: >-
  Psychological researchers often need to predict responses that have not been collected, yet commonly used regression and machine-learning models depend on responses collected within the current study and have difficulty using text directly. Foundation models relax these constraints by drawing on regularities learned during large-scale pretraining on external datasets and provide opportunities to predict when target responses are scarce or unavailable and to let text enter prediction directly. Here we provide a practical guide to tabular and language foundation models for psychological research. Using life satisfaction as a running example, we explain how each model family turns parameters estimated during pretraining and study data into predictions and how they differ from familiar regression models and tree ensembles, before showing how to run them with example code. We then compare six foundation models with conventional models across 41 psychological and behavioral outcomes from nine large-scale studies (<i>N</i> = 22,622) to provide additional evidence for model choice in structured-data settings. Across most sample sizes, tabular foundation models matched or outperformed tuned conventional models without study-specific hyperparameter tuning, and zero-shot language foundation models, which require no target responses, outperformed conventional models trained on small samples. Drawing on these results and other existing applications, we discuss how to select, use, and evaluate models according to the form of participant information and the availability of target responses. We also discuss risks associated with pretraining data and the role psychological researchers can play in developing and evaluating these models. Foundation models expand the predictive toolkit that psychological researchers already use, allowing researchers to draw on regularities learned during pretraining when responses are scarce or information is recorded as text.
topics:         ["Foundation models", "Human response prediction", "Model comparison"]
tags:           [llm-evaluation, machine-learning, llms, human-behavior]
directions:     [dir-simulation]
date:           2026-08-26 00:01:00 -0400
selected:       true
working_paper:  true
pub:            ""
pub_date:       ""
cover:          /assets/images/covers/foundationResponse26.png
authors:
  - <b>Zonghan Li</b>
  - Feng Ji
links:
  Preprint: https://arxiv.org/abs/2612.01226
---
