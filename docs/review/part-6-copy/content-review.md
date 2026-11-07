# Copy review: part 6

Wording changes to the patient-facing text of the Dr. R. Suresh site. Text values in `/content` only; no layout, code, keys, phone numbers, address, the 13+ figure, the specialty list or URLs changed.

**How to read this.** Text is shown as it appears on the site (review tags removed). *Tags* are the markers the line carries in the content file: `DRAFT` means the doctor must approve the wording; `CONFIRM` means the clinic must confirm the fact; `CONFIRM WITH CLINIC` means a test or equipment that stays off the live site until confirmed. Every changed line that can carry a tag is tagged `DRAFT`. Lines marked **Check** need the doctor's attention for the reason given.

**Reading level** of the changed lines, by a rough Flesch-Kincaid estimate: grade 6.8 before, grade 6.2 after (target: about 8). The copy was already below the target; the main gains are shorter sentences, "you" in place of "the patient", active verbs, and plain-word explanations of medical terms the first time each appears on a page.

## content/home.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `mission.summary` | To help people with breathing and allergy problems understand what is happening and what to do next. | We help you understand your breathing or allergy problem and what to do next. | DRAFT |  |
| `mission.full.0` | Every consultation should leave a patient clearer about the problem, the treatment and when to come back. | You should leave each visit knowing what the problem is, how to take your treatment and when to come back. | DRAFT |  |
| `mission.full.1` | We explain each step in plain language and recommend tests only when they change the treatment. | We explain each step in plain words, and suggest a test only when its result could change your treatment. | DRAFT |  |
| `vision.summary` | Chest and allergy care in Hanamkonda that patients and families can follow with confidence. | Chest and allergy care in Hanamkonda that you and your family can understand and follow. | DRAFT |  |
| `vision.full.0` | We want people in and around Warangal to seek help early for a cough, wheeze or disturbed sleep, close to home. | We want people in and around Warangal to get a cough, wheeze or poor sleep checked early, close to home. | DRAFT |  |
| `vision.full.1` | We also want long-term conditions to be reviewed regularly, so that care continues between visits. | We also want long-term conditions such as asthma and COPD to be reviewed regularly, so your care carries on between visits. | DRAFT |  |
| `aboutTeaser.intro` | Learn about {doctor}'s training and how consultations at the clinic work. | Find out about {doctor}'s training and what happens when you see him. | DRAFT |  |
| `whatsappBand.body` | Send a message to ask a question or arrange an appointment. | Send us a message to ask a question or to book a time to visit. | DRAFT |  |

## content/hero.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `subline` | {doctor} treats asthma, COPD, allergy, chronic cough and sleep-related breathing problems at a calm, unhurried clinic in Hanamkonda. | {doctor} treats asthma, COPD (a long-term lung disease), allergy, long-lasting cough and breathing problems during sleep. His clinic in Hanamkonda is calm, and you are not rushed. | DRAFT | **Check.** Clinical: short definition of COPD added. Also a promise about the clinic ("you are not rushed"), reworded from "unhurried". |
| `reassurance` | Consultations in person. Follow-ups can be arranged on WhatsApp. | You see the doctor in person. You can arrange follow-ups on WhatsApp. | DRAFT | **Check.** Clinic to confirm that follow-ups are arranged on WhatsApp (already open in CLIENT_TODO.md). |

## content/services.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | Consultations and ongoing care for lung, allergy and sleep-related breathing problems. | Care for lung, allergy and sleep-related breathing problems, from your first visit to follow-up. | DRAFT |  |
| `items.0.text.0` | An in-person consultation for cough, breathlessness, wheeze, chest symptoms or allergy. | See the doctor in person about a cough, breathlessness, wheeze (a whistling sound as you breathe), chest symptoms or allergy. | DRAFT | **Check.** Clinical: definition of wheeze added. |
| `items.1.text.0` | Review visits to see how a treatment plan is working and change it if needed. | Return visits to check how your treatment is working, and to change it if needed. | DRAFT |  |
| `items.2.text.0` | A review of your symptoms and likely triggers at home, at work and through the seasons. | The doctor goes through your symptoms and what seems to set them off at home, at work or in certain seasons. | DRAFT |  |
| `items.2.test` | Allergy testing, if the doctor advises it. | Allergy tests, if the doctor advises them. | DRAFT, CONFIRM WITH CLINIC | **Check.** Clinic to confirm it offers this test. |
| `items.3.text` | Long-term care that covers inhaler technique, triggers and regular review. | Ongoing care for asthma and COPD, a long-term lung disease that makes breathing harder over time. Each review checks how you use your inhaler, what sets off your symptoms and how you are doing. | DRAFT | **Check.** Clinical: definition of COPD added. |
| `items.3.test` | Breathing test (spirometry), if the doctor advises it. | A breathing test called spirometry, where you blow into a tube to measure how your lungs work, if the doctor advises it. | DRAFT, CONFIRM WITH CLINIC | **Check.** Clinical: description of spirometry added. Clinic to confirm it offers this test. |
| `items.4.text.0` | A review of snoring, daytime sleepiness and pauses in breathing that others have noticed. | A check of your snoring, daytime sleepiness and any pauses in your breathing that others have noticed at night. | DRAFT |  |
| `items.4.test` | Sleep study and advice on breathing devices, if the doctor advises them. | A sleep study, which records your breathing overnight, and advice on breathing devices, if the doctor advises them. | DRAFT, CONFIRM WITH CLINIC | **Check.** Clinical: description of a sleep study added. Clinic to confirm it offers this. |
| `items.5.text` | Check-ups during and after tuberculosis treatment, including a review of any side effects. | Check-ups during and after treatment for tuberculosis (TB), an infection that usually affects the lungs. The doctor also checks for side effects of the medicines. | DRAFT | **Check.** Clinical: definition of TB added. |
| `items.5.test` | Chest X-ray or sputum test, if the doctor advises it. | A chest X-ray or a sputum test, which checks the mucus you cough up, if the doctor advises it. | DRAFT, CONFIRM WITH CLINIC | **Check.** Clinical: description of a sputum test added. Clinic to confirm it offers these tests. |
| `book.body` | Share a few details and the clinic will confirm a time. | Send a few details, and the clinic will call or message you to fix a time. | DRAFT |  |

## content/conditions.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | Lung and breathing problems often overlap. If you are not sure which applies, describe your symptoms at your visit. | Lung and breathing problems often overlap. If you are not sure which one you have, tell the doctor your symptoms at your visit. | DRAFT |  |
| `notSure.body` | Many breathing symptoms overlap. Send a short question and the clinic will help you decide where to start. | Send a short question about your symptoms. The clinic will help you decide where to start. | DRAFT |  |
| `items.0.explanation` | Asthma causes the airways to narrow and swell, which can make breathing wheezy or tight. Symptoms often come and go, and they can be controlled with the right inhaler plan and triggers identified. | In asthma, the airways (the tubes that carry air into your lungs) swell and narrow, so your chest can feel tight and your breathing wheezy. Symptoms often come and go. The right inhaler plan, and knowing your triggers, can help keep them under control. | DRAFT | **Check.** Clinical: definition of airways added. The second sentence describes what treatment can do; softened from "can be controlled" to "can help keep them under control". Check it against the NMC guidelines. |
| `items.1.explanation` | COPD is a long-term lung condition in which the airways are damaged, most often by smoking or by years of smoke from cooking fires. Breathing gets harder slowly, but treatment and breathing exercises can help you stay active. | COPD (chronic obstructive pulmonary disease) is long-term damage to the airways, usually from smoking or from years of smoke from cooking fires. Breathing gets harder slowly, but treatment and breathing exercises can help you stay active. | DRAFT | **Check.** Clinical: full name of COPD added; "most often" became "usually" ("most" is on the banned list). Second sentence unchanged. |
| `items.1.signs.1` | A cough with phlegm on most mornings | A cough with phlegm (mucus) on more mornings than not | DRAFT | **Check.** Clinical: reworded to avoid "most". Check that "more mornings than not" keeps the meaning you intend. |
| `items.2.explanation.0` | An allergy is the body over-reacting to something harmless, such as dust mites, pollen or mould. | An allergy is your body over-reacting to something harmless, such as dust mites, pollen or mould. | DRAFT |  |
| `items.3.explanation` | A cough that lasts two weeks or more needs a proper check, not just another cough syrup. Common causes include asthma, allergy, acid reflux and infections, including tuberculosis. | If your cough has lasted two weeks or more, have it checked properly rather than trying another cough syrup. Common causes include asthma, allergy, acid reflux (stomach acid rising into the throat) and infections such as tuberculosis (TB). | DRAFT | **Check.** Clinical: definition of acid reflux added. Two weeks here, three weeks in the cough question: the doctor should choose one (open since part 2). |
| `items.4.explanation` | Tuberculosis treatment runs for several months, and regular check-ups help make sure the medicines are working and are not causing side effects. We also see patients whose symptoms continue after treatment has finished. | TB treatment lasts several months. Regular check-ups show whether the medicines are working and whether they are causing side effects. The clinic also sees people whose symptoms continue after treatment has finished. | DRAFT | **Check.** Clinical: "help make sure" became "show whether". |
| `items.4.signs.2` | Side effects such as nausea, joint pain or yellow eyes | Side effects such as feeling sick, joint pain or yellow eyes | DRAFT | **Check.** Clinical: "nausea" replaced with "feeling sick". |
| `items.5.explanation.1` | It leaves people tired during the day and is linked to high blood pressure. | It can leave you tired during the day, and it is linked to high blood pressure. | DRAFT | **Check.** Clinical: "leaves people tired" softened to "can leave you tired". |

## content/questions.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `contact.line` | Not finding your answer? {call} or {message}. | Have another question? {call} or {message}. | DRAFT |  |
| `items.1.question` | When should I see a lung specialist for a long-lasting cough? | When should I get a cough checked? | DRAFT, CONFIRM |  |
| `items.1.answer.0` | A cough lasting more than three weeks is worth checking, especially with breathlessness, blood in sputum, weight loss or fever. | A cough that lasts more than three weeks is worth checking, especially if you also have breathlessness, weight loss, fever or blood in your sputum (the mucus you cough up). | DRAFT, CONFIRM | **Check.** Clinical: three weeks here, two weeks on the cough card. The doctor should choose one. |
| `items.2.answer` | Yes. Many people improve with lifestyle changes, a sleep assessment and, where needed, a breathing device. The right option depends on the assessment. | Yes, there are treatments. After a sleep assessment, options may include lifestyle changes and, where needed, a breathing device you wear at night. The right option depends on what the assessment shows. | DRAFT, CONFIRM | **Check.** Clinical: "Many people improve" removed, as it described an outcome. Check the list of options. |
| `items.3.question` | What is the difference between asthma and COPD? | How are asthma and COPD different? | DRAFT, CONFIRM |  |
| `items.3.answer` | Asthma often starts early in life and symptoms can vary a lot. COPD usually develops over years, often in people who smoke or have been exposed to smoke or dust, and is more persistent. | Asthma often starts early in life, and symptoms can change a lot from day to day. COPD usually develops over many years, often in people who smoke or who have breathed in smoke or dust. Its symptoms tend to stay, rather than come and go. | DRAFT, CONFIRM | **Check.** Clinical: "vary a lot" became "change a lot from day to day"; "more persistent" became "tend to stay, rather than come and go". |
| `items.4.answer.1` | For urgent problems, call directly. | For anything urgent, please call instead. | DRAFT, CONFIRM |  |
| `items.5.answer.1` | Don't wait for a clinic appointment. | A clinic appointment is not the place to deal with an emergency. | DRAFT, CONFIRM | **Check.** Safety: reworded to avoid "Don't wait". Check it still reads as a clear instruction. |

## content/visit-process.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `steps.2.text.1` | You'll be told why before anything is done. | The doctor tells you why before doing anything. | DRAFT, CONFIRM |  |

## content/why-us.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | What we are working towards, and what to expect when you come to the clinic. | What the clinic is working towards, and what you can expect when you visit. | DRAFT |  |
| `points.0.text.0` | Consultations are in person, with time to talk through your symptoms and your questions. | You see the doctor in person, with time to talk through your symptoms and ask your questions. | DRAFT |  |
| `points.1.title` | Plain-language explanations | Explanations in plain words | DRAFT |  |
| `points.1.text.0` | You are told what the doctor thinks is happening and what each part of the plan is for, in words you can follow. | The doctor tells you what he thinks is happening and what each part of your plan is for, in words you can follow. | DRAFT |  |
| `points.2.text.0` | Follow-ups and questions can be arranged by WhatsApp, so you know how to reach the clinic after your visit. | You can ask questions and arrange follow-ups on WhatsApp, so you know how to reach the clinic after your visit. | DRAFT | **Check.** Clinic to confirm that follow-ups are arranged on WhatsApp. |
| `points.3.text.0` | A test is recommended when its result would change what happens next, and you are told why first. | The doctor suggests a test only when its result could change your treatment, and tells you why first. | DRAFT |  |

## content/about.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `bio.0` | Dr. Suresh practises pulmonology with a focus on asthma, COPD, allergy and sleep-related breathing. Each visit starts with listening: how long symptoms have lasted, what makes them better or worse, and what the patient is worried about. | Dr. Suresh practises pulmonology, the care of the lungs and breathing. His focus is asthma, COPD, allergy and breathing problems during sleep. Each visit starts with listening: how long you have had your symptoms, what makes them better or worse, and what worries you. | DRAFT | **Check.** Definition of pulmonology added. |
| `bio.1` | He believes a good plan is one a patient understands and can follow at home. Tests are recommended when they change the treatment, not as a routine. | He believes a good plan is one you understand and can follow at home. He suggests a test when it could change your treatment, not as a routine. | DRAFT |  |

## content/gallery.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | A look at the clinic, so you know what to expect when you arrive. | Photos of the clinic, so you know what to expect when you arrive. | DRAFT |  |

## content/booking.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | Share a few details and the clinic will confirm a time by phone or WhatsApp. | Fill in a few details. The clinic will call or WhatsApp you to confirm a time. | DRAFT |  |
| `form.errors.ageInvalid` | Please enter age in years, as a number. | Please enter your age in years, as a number. | none (shown as-is) | **Check.** Form message shown as-is, so it cannot carry a DRAFT tag. Listed here for approval. |
| `success.body` | The clinic will contact you shortly. If your problem is urgent, please call now. | The clinic will contact you soon to confirm a time. If your problem is urgent, please call the clinic now. | DRAFT |  |
| `privacy.text` | Your details are used only to arrange your appointment. {link}. | The clinic uses your details only to arrange your appointment. {link}. | DRAFT |  |

## content/blog.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `intro` | Plain-language articles on lung health, allergy and sleep-related breathing. | Short articles in plain words about lung health, allergy and breathing problems during sleep. | DRAFT |  |

## content/blog/sample-post.json

| Where | Before | After | Tags | Check |
| --- | --- | --- | --- | --- |
| `title` | What to bring to your first visit to a chest clinic | What to bring to your first visit | DRAFT |  |
| `excerpt` | A short checklist that helps the doctor see your history at your first visit. | A short checklist to help the doctor understand your history at your first visit. | DRAFT |  |
| `description` | Sample article: what to bring to a first visit at a chest clinic, including medicines, inhalers, earlier reports and a note of how your symptoms began. | Sample article: what to bring to your first visit at the chest clinic, including medicines, inhalers, earlier reports and notes on how your symptoms began. | DRAFT |  |
| `body.0` | A first visit is easier when the doctor can see what has already been tried. A few things from home can help. | Your first visit goes more smoothly when the doctor can see what you have already tried. A few things from home can help. | DRAFT |  |
| `body.2` | Bring all the medicines you take now, or their strips and bottles. Bring any inhalers and spacers too, so your technique can be checked. | Bring all the medicines you take now, or their strips and bottles. Bring any inhalers and spacers too, so the doctor can check how you use them. A spacer is the tube that fits onto an inhaler. | DRAFT | **Check.** Definition of a spacer added. |
| `body.4` | Old X-rays, CT scans and their reports show how things have changed over time. Earlier prescriptions and hospital discharge summaries are useful as well. | Old X-rays and CT scans (detailed scans of your chest), with their reports, show how things have changed. Bring earlier prescriptions and hospital discharge summaries too. | DRAFT | **Check.** Definition of a CT scan added. |
| `body.5.heading` | A note of your symptoms | Notes on your symptoms | DRAFT |  |
| `body.6` | Write down when the symptoms began and what makes them better or worse. If someone has noticed your snoring or pauses in your breathing, ask them what they saw. | Write down when your symptoms began and what makes them better or worse. If someone has noticed your snoring or pauses in your breathing, ask them what they saw. | DRAFT |  |

## Files and text left unchanged

| File | Why |
| --- | --- |
| visit.json | Short labels shown as-is (address, hours, buttons, map note), already plain. "Call us to confirm today's hours." was specified in the brief. |
| site.json | Facts (name, doctor, phone, address, 13+, specialty list, URLs) are out of scope. The footer description is already plain and specific. |
| footer.json | Labels, the emergency line (specified wording) and the credit line (owner's decision). |
| header.json | Menu and button labels; already short. |
| seo.json | Search titles and descriptions, kept at 150 to 160 characters; no filler or banned words. |
| privacy.json, terms.json | Placeholder pages; the clinic is to supply the real text. |
| styleguide.json | Internal design reference page (/styleguide), not part of the patient site. |
| Headings and buttons in every file | Shown as-is, so a reworded heading could not carry a DRAFT tag. All are under eight words, and several were specified in the brief ("Our mission", "Our vision", "A look inside our clinic", "Connect with us on WhatsApp"). |

## Lines the doctor must check

- **content/hero.json** `subline`: "{doctor} treats asthma, COPD (a long-term lung disease), allergy, long-lasting cough and breathing problems during sleep. His clinic in Hanamkonda is calm, and you are not rushed."  
  Clinical: short definition of COPD added. Also a promise about the clinic ("you are not rushed"), reworded from "unhurried".
- **content/hero.json** `reassurance`: "You see the doctor in person. You can arrange follow-ups on WhatsApp."  
  Clinic to confirm that follow-ups are arranged on WhatsApp (already open in CLIENT_TODO.md).
- **content/services.json** `items.0.text.0`: "See the doctor in person about a cough, breathlessness, wheeze (a whistling sound as you breathe), chest symptoms or allergy."  
  Clinical: definition of wheeze added.
- **content/services.json** `items.2.test`: "Allergy tests, if the doctor advises them."  
  Clinic to confirm it offers this test.
- **content/services.json** `items.3.text`: "Ongoing care for asthma and COPD, a long-term lung disease that makes breathing harder over time. Each review checks how you use your inhaler, what sets off your symptoms and how you are doing."  
  Clinical: definition of COPD added.
- **content/services.json** `items.3.test`: "A breathing test called spirometry, where you blow into a tube to measure how your lungs work, if the doctor advises it."  
  Clinical: description of spirometry added. Clinic to confirm it offers this test.
- **content/services.json** `items.4.test`: "A sleep study, which records your breathing overnight, and advice on breathing devices, if the doctor advises them."  
  Clinical: description of a sleep study added. Clinic to confirm it offers this.
- **content/services.json** `items.5.text`: "Check-ups during and after treatment for tuberculosis (TB), an infection that usually affects the lungs. The doctor also checks for side effects of the medicines."  
  Clinical: definition of TB added.
- **content/services.json** `items.5.test`: "A chest X-ray or a sputum test, which checks the mucus you cough up, if the doctor advises it."  
  Clinical: description of a sputum test added. Clinic to confirm it offers these tests.
- **content/conditions.json** `items.0.explanation`: "In asthma, the airways (the tubes that carry air into your lungs) swell and narrow, so your chest can feel tight and your breathing wheezy. Symptoms often come and go. The right inhaler plan, and knowing your triggers, can help keep them under control."  
  Clinical: definition of airways added. The second sentence describes what treatment can do; softened from "can be controlled" to "can help keep them under control". Check it against the NMC guidelines.
- **content/conditions.json** `items.1.explanation`: "COPD (chronic obstructive pulmonary disease) is long-term damage to the airways, usually from smoking or from years of smoke from cooking fires. Breathing gets harder slowly, but treatment and breathing exercises can help you stay active."  
  Clinical: full name of COPD added; "most often" became "usually" ("most" is on the banned list). Second sentence unchanged.
- **content/conditions.json** `items.1.signs.1`: "A cough with phlegm (mucus) on more mornings than not"  
  Clinical: reworded to avoid "most". Check that "more mornings than not" keeps the meaning you intend.
- **content/conditions.json** `items.3.explanation`: "If your cough has lasted two weeks or more, have it checked properly rather than trying another cough syrup. Common causes include asthma, allergy, acid reflux (stomach acid rising into the throat) and infections such as tuberculosis (TB)."  
  Clinical: definition of acid reflux added. Two weeks here, three weeks in the cough question: the doctor should choose one (open since part 2).
- **content/conditions.json** `items.4.explanation`: "TB treatment lasts several months. Regular check-ups show whether the medicines are working and whether they are causing side effects. The clinic also sees people whose symptoms continue after treatment has finished."  
  Clinical: "help make sure" became "show whether".
- **content/conditions.json** `items.4.signs.2`: "Side effects such as feeling sick, joint pain or yellow eyes"  
  Clinical: "nausea" replaced with "feeling sick".
- **content/conditions.json** `items.5.explanation.1`: "It can leave you tired during the day, and it is linked to high blood pressure."  
  Clinical: "leaves people tired" softened to "can leave you tired".
- **content/questions.json** `items.1.answer.0`: "A cough that lasts more than three weeks is worth checking, especially if you also have breathlessness, weight loss, fever or blood in your sputum (the mucus you cough up)."  
  Clinical: three weeks here, two weeks on the cough card. The doctor should choose one.
- **content/questions.json** `items.2.answer`: "Yes, there are treatments. After a sleep assessment, options may include lifestyle changes and, where needed, a breathing device you wear at night. The right option depends on what the assessment shows."  
  Clinical: "Many people improve" removed, as it described an outcome. Check the list of options.
- **content/questions.json** `items.3.answer`: "Asthma often starts early in life, and symptoms can change a lot from day to day. COPD usually develops over many years, often in people who smoke or who have breathed in smoke or dust. Its symptoms tend to stay, rather than come and go."  
  Clinical: "vary a lot" became "change a lot from day to day"; "more persistent" became "tend to stay, rather than come and go".
- **content/questions.json** `items.5.answer.1`: "A clinic appointment is not the place to deal with an emergency."  
  Safety: reworded to avoid "Don't wait". Check it still reads as a clear instruction.
- **content/why-us.json** `points.2.text.0`: "You can ask questions and arrange follow-ups on WhatsApp, so you know how to reach the clinic after your visit."  
  Clinic to confirm that follow-ups are arranged on WhatsApp.
- **content/about.json** `bio.0`: "Dr. Suresh practises pulmonology, the care of the lungs and breathing. His focus is asthma, COPD, allergy and breathing problems during sleep. Each visit starts with listening: how long you have had your symptoms, what makes them better or worse, and what worries you."  
  Definition of pulmonology added.
- **content/booking.json** `form.errors.ageInvalid`: "Please enter your age in years, as a number."  
  Form message shown as-is, so it cannot carry a DRAFT tag. Listed here for approval.
- **content/blog/sample-post.json** `body.2`: "Bring all the medicines you take now, or their strips and bottles. Bring any inhalers and spacers too, so the doctor can check how you use them. A spacer is the tube that fits onto an inhaler."  
  Definition of a spacer added.
- **content/blog/sample-post.json** `body.4`: "Old X-rays and CT scans (detailed scans of your chest), with their reports, show how things have changed. Bring earlier prescriptions and hospital discharge summaries too."  
  Definition of a CT scan added.
