# Client to-do

Things we need from Dr. Suresh or the clinic before launch. Tick each item when it is settled.

## Facts to supply or confirm

- [x] **Website address**: https://drrsuresh.vercel.app (`content/site.json` → `url`; a `SITE_URL` setting on the host overrides it).
- [ ] **Map coordinates of the entrance**, from Google Maps (right-click the pin), for search results (`address.latitude`, `address.longitude`).
- [x] **Phone number**: +91 99630 60098 (`content/site.json` → `contact.phone`, stored once)
- [x] **WhatsApp number**: the same number; the link is built from `contact.phone`
- [ ] **Clinic hours** for each day, including Sunday and any lunch break, plus a one-line summary for the footer (`hours.week`, `hours.summary`, then set `hours.confirmed` to `true`)
- [ ] **Doctor's photograph.** See "Compliance decisions" below. `/dr-suresh.jpg` appears AI-generated: confirm it is a true likeness of Dr. Suresh, as patients will compare it with the doctor they meet (`doctor.photo`)
- [ ] **Address check.** "beside Hotel" looks incomplete. Which hotel? Please confirm every line as it should appear (`address.lines`)
- [ ] **Google Maps link** to the clinic's own listing, so "Get directions" lands on the right door (`address.mapsPlaceUrl`). Until then, directions search for the clinic name and address.
- [ ] **Nearest landmark** patients would recognise (`address.landmark`)
- [ ] **Parking**, only if there is something useful to say (`address.parking`). Left blank, nothing shows.
- [ ] **Address confirmed.** The address, map and directions already show on the live site, so please check them first. Once every line is right, set `address.verified` to `true`. Until then the address stays out of the search-engine data on the home page.
- [ ] **Booking on WhatsApp.** The hero's "Book a consultation" opens WhatsApp with a message already typed. Confirm WhatsApp is how the clinic wants bookings, which number answers it, and who replies. The header's "Book a visit" and the buttons on /services lead to the form on /book instead.
- [ ] **Follow-ups on WhatsApp.** The hero says "Consultations in person. Follow-ups can be arranged on WhatsApp." Confirm this is true before launch (`content/hero.json` → `reassurance`).
- [ ] **Languages the doctor consults in.** No longer shown anywhere (the qualification strip under the hero was removed). Tell us if you would like them added elsewhere.
- [ ] **Headline choice.** Five headline options are listed in `content/hero.json` → `_headlineAlternatives`.
- [ ] **Tests and equipment on /services.** Confirm which tests the clinic offers. Each is marked `[CONFIRM WITH CLINIC]` in `content/services.json` and stays off the live site until the marker is removed.
- [ ] **Clinic photos** for /gallery and the home page. /gallery has six places: entrance, reception, waiting area, consultation room, examination area and outside. Save each photo in `public/gallery` under its place's name (for example `entrance.jpg`) and it appears there; until then the place says "Photo coming soon". Names and captions are in `content/gallery.json`. Rooms and equipment only. The home page section needs at least 3 photos.
- [ ] **Blog.** Not in the menu; /blog still works by its address and is in the sitemap. No article is published, so /blog says "Articles coming soon". `content/blog/sample-post.json` is a layout sample only: delete it or replace it before the first real article.
- [ ] **Booking form service.** Choose where booking requests go (a form service or the clinic's own system) and who reads them, then set `content/booking.json` → `endpoint`. Until then the form validates but sends nothing; patients are asked to call or WhatsApp.
- [ ] **Privacy notice.** `/privacy` is a placeholder. The clinic needs a notice covering what the booking form collects, why, who receives it (including the form service), how long it is kept and how to ask for deletion, in line with the Digital Personal Data Protection Act, 2023.
- [ ] **Terms of use.** `/terms` is a placeholder too.
- [ ] **Medical registration number** for the footer, as it should appear, including the council (`content/footer.json` → `registration.value`).
- [x] **Social media links**: YouTube and Instagram (`content/site.json` → `social`). Leave a value empty to hide it.

## Compliance decisions

Measured against the NMC ethical advertising guidelines (6 October 2026).

- [ ] **Doctor's photo.** Doctor and compliance adviser to confirm the photo before launch (NMC ethical advertising guidelines, 6 October 2026).
- [x] **Share image and schema.** Share image and schema intentionally exclude the doctor's photo (NMC guidelines).
- [x] **Footer credit.** Footer credit kept as the owner's decision. Remove if it is ever used in advertising.
- [ ] **Wording to check against the guidelines.** "They can be controlled with the right inhaler plan" (`conditions.json`, asthma) and "Many people improve..." (`questions.json`, sleep apnoea) are existing drafts that come close to describing outcomes. The doctor or adviser should approve or soften them.
- Rules for all new content: no patient counts, success rates, outcomes, testimonials, guarantees, identifiable patients or before-and-after images. Never use "best", "top", "leading", "No. 1", "100%", "guaranteed", "cure", "painless" or "instant".

## Design decisions

- [ ] **Button colour.** White text on the specified clay `#B8704F` is 3.8:1, below the 4.5:1 accessibility minimum. Approve the deepened clay `#9A5638` (5.6:1), or keep the original with larger, bold button text. See the "Buttons" block on `/styleguide`.

## Sentences and facts awaiting approval

Every clinical sentence on the site starts as `[DRAFT]` in `/content`. To approve one, the doctor reads it and we remove the `[DRAFT]` marker.
Facts awaiting the clinic are marked `[CONFIRM]`, or `[CONFIRM WITH CLINIC]` for a test or piece of equipment. Review mode (`NEXT_PUBLIC_REVIEW_MODE=true`) outlines them in yellow. On the live site a `[CONFIRM]` sentence shows plainly and a bare `[CONFIRM]` with no value is hidden; the years band and any `[CONFIRM WITH CLINIC]` item stay hidden until the marker is removed.
Run `npm run drafts:check` before launch; it fails while any `[DRAFT]` or `[CONFIRM]` remains.

<!-- drafts:start -->

Generated by `npm run drafts`; do not edit by hand.

### Draft sentences for the doctor to approve (148)

#### content/about.json

- [ ] A doctor who explains before he prescribes.  
  <sub>`heading`</sub>
- [ ] Dr. Suresh practises pulmonology, the care of the lungs and breathing.  
  <sub>`bio[0][0]`</sub>
- [ ] His focus is asthma, COPD, allergy and breathing problems during sleep.  
  <sub>`bio[0][1]`</sub>
- [ ] Each visit starts with listening: how long you have had your symptoms, what makes them better or worse, and what worries you.  
  <sub>`bio[0][2]`</sub>
- [ ] He believes a good plan is one you understand and can follow at home.  
  <sub>`bio[1][0]`</sub>
- [ ] He suggests a test when it could change your treatment, not as a routine.  
  <sub>`bio[1][1]`</sub>
- [ ] A diagnosis should make the next step clearer, not longer.  
  <sub>`pullLine`</sub>

#### content/blog.json

- [ ] Short articles in plain words about lung health, allergy and breathing problems during sleep.  
  <sub>`intro`</sub>

#### content/blog/sample-post.json

- [ ] What to bring to your first visit  
  <sub>`title`</sub>
- [ ] A short checklist to help the doctor understand your history at your first visit.  
  <sub>`excerpt`</sub>
- [ ] Sample article: what to bring to your first visit at the chest clinic, including medicines, inhalers, earlier reports and notes on how your symptoms began.  
  <sub>`description`</sub>
- [ ] Your first visit goes more smoothly when the doctor can see what you have already tried.  
  <sub>`body[0][0]`</sub>
- [ ] A few things from home can help.  
  <sub>`body[0][1]`</sub>
- [ ] Medicines and inhalers  
  <sub>`body[1].heading`</sub>
- [ ] Bring all the medicines you take now, or their strips and bottles.  
  <sub>`body[2][0]`</sub>
- [ ] Bring any inhalers and spacers too, so the doctor can check how you use them.  
  <sub>`body[2][1]`</sub>
- [ ] A spacer is the tube that fits onto an inhaler.  
  <sub>`body[2][2]`</sub>
- [ ] Earlier reports  
  <sub>`body[3].heading`</sub>
- [ ] Old X-rays and CT scans (detailed scans of your chest), with their reports, show how things have changed.  
  <sub>`body[4][0]`</sub>
- [ ] Bring earlier prescriptions and hospital discharge summaries too.  
  <sub>`body[4][1]`</sub>
- [ ] Notes on your symptoms  
  <sub>`body[5].heading`</sub>
- [ ] Write down when your symptoms began and what makes them better or worse.  
  <sub>`body[6][0]`</sub>
- [ ] If someone has noticed your snoring or pauses in your breathing, ask them what they saw.  
  <sub>`body[6][1]`</sub>

#### content/booking.json

- [ ] Fill in a few details. The clinic will call or WhatsApp you to confirm a time.  
  <sub>`intro`</sub>
- [ ] The clinic will contact you soon to confirm a time. If your problem is urgent, please call the clinic now.  
  <sub>`success.body`</sub>
- [ ] The clinic uses your details only to arrange your appointment. {link}.  
  <sub>`privacy.text`</sub>

#### content/conditions.json

- [ ] Lung and breathing problems often overlap. If you are not sure which one you have, tell the doctor your symptoms at your visit.  
  <sub>`intro`</sub>
- [ ] Send a short question about your symptoms. The clinic will help you decide where to start.  
  <sub>`notSure.body`</sub>
- [ ] In asthma, the airways (the tubes that carry air into your lungs) swell and narrow, so your chest can feel tight and your breathing wheezy.  
  <sub>`items[0].explanation[0]`</sub>
- [ ] Symptoms often come and go. The right inhaler plan, and knowing your triggers, can help keep them under control.  
  <sub>`items[0].explanation[1]`</sub>
- [ ] Night-time cough  
  <sub>`items[0].signs[0]`</sub>
- [ ] Wheeze after exercise or cold air  
  <sub>`items[0].signs[1]`</sub>
- [ ] Breathlessness with colds  
  <sub>`items[0].signs[2]`</sub>
- [ ] COPD (chronic obstructive pulmonary disease) is long-term damage to the airways, usually from smoking or from years of smoke from cooking fires.  
  <sub>`items[1].explanation[0]`</sub>
- [ ] Breathing gets harder slowly, but treatment and breathing exercises can help you stay active.  
  <sub>`items[1].explanation[1]`</sub>
- [ ] Breathlessness when walking or climbing stairs  
  <sub>`items[1].signs[0]`</sub>
- [ ] A cough with phlegm (mucus) on more mornings than not  
  <sub>`items[1].signs[1]`</sub>
- [ ] Chest infections that take longer to clear  
  <sub>`items[1].signs[2]`</sub>
- [ ] An allergy is your body over-reacting to something harmless, such as dust mites, pollen or mould.  
  <sub>`items[2].explanation[0]`</sub>
- [ ] In the nose and chest it can cause sneezing, a blocked nose and a dry cough that keeps coming back.  
  <sub>`items[2].explanation[1]`</sub>
- [ ] Sneezing or a runny nose in certain seasons or places  
  <sub>`items[2].signs[0]`</sub>
- [ ] A dry, tickly cough, often at night  
  <sub>`items[2].signs[1]`</sub>
- [ ] Itchy eyes or throat  
  <sub>`items[2].signs[2]`</sub>
- [ ] If your cough has lasted two weeks or more, have it checked properly rather than trying another cough syrup.  
  <sub>`items[3].explanation[0]`</sub>
- [ ] Common causes include asthma, allergy, acid reflux (stomach acid rising into the throat) and infections such as tuberculosis (TB).  
  <sub>`items[3].explanation[1]`</sub>
- [ ] A cough that has lasted two weeks or more  
  <sub>`items[3].signs[0]`</sub>
- [ ] Coughing that disturbs your sleep  
  <sub>`items[3].signs[1]`</sub>
- [ ] A tickle or throat-clearing that keeps returning  
  <sub>`items[3].signs[2]`</sub>
- [ ] TB treatment lasts several months.  
  <sub>`items[4].explanation[0]`</sub>
- [ ] Regular check-ups show whether the medicines are working and whether they are causing side effects.  
  <sub>`items[4].explanation[1]`</sub>
- [ ] The clinic also sees people whose symptoms continue after treatment has finished.  
  <sub>`items[4].explanation[2]`</sub>
- [ ] Cough or fever that returns during or after treatment  
  <sub>`items[4].signs[0]`</sub>
- [ ] Weight loss or poor appetite  
  <sub>`items[4].signs[1]`</sub>
- [ ] Side effects such as feeling sick, joint pain or yellow eyes  
  <sub>`items[4].signs[2]`</sub>
- [ ] In sleep apnoea, the throat narrows or closes during sleep, so breathing stops and starts through the night.  
  <sub>`items[5].explanation[0]`</sub>
- [ ] It can leave you tired during the day, and it is linked to high blood pressure.  
  <sub>`items[5].explanation[1]`</sub>
- [ ] Loud snoring, with pauses that others notice  
  <sub>`items[5].signs[0]`</sub>
- [ ] Waking unrefreshed or with a headache  
  <sub>`items[5].signs[1]`</sub>
- [ ] Sleepiness during the day, even while driving  
  <sub>`items[5].signs[2]`</sub>

#### content/gallery.json

- [ ] Photos of the clinic, so you know what to expect when you arrive.  
  <sub>`intro`</sub>

#### content/hero.json

- [ ] Breathing problems deserve a clear diagnosis.  
  <sub>`headline`</sub>
- [ ] Dr. R. Suresh treats asthma, COPD (a long-term lung disease), allergy, long-lasting cough and breathing problems during sleep.  
  <sub>`subline[0]`</sub>
- [ ] His clinic in Hanamkonda is calm, and you are not rushed.  
  <sub>`subline[1]`</sub>
- [ ] You see the doctor in person. You can arrange follow-up's on WhatsApp.  
  <sub>`reassurance`</sub>

#### content/home.json

- [ ] To help you understand your breathing or allergy problem, and leave with a clear plan you can follow at home.  
  <sub>`mission.summary[0]`</sub>
- [ ] We listen, examine you and explain what we find in plain words.  
  <sub>`mission.summary[1]`</sub>
- [ ] By the end of each visit, you should know what the problem is, how to take your treatment and when to come back.  
  <sub>`mission.full[0]`</sub>
- [ ] We suggest a test only when its result could change your treatment, and we tell you why first.  
  <sub>`mission.full[1]`</sub>
- [ ] Chest and allergy care close to home for families in Hanamkonda and Warangal.  
  <sub>`vision.summary[0]`</sub>
- [ ] Care that you can understand, ask questions about and keep up with between visits.  
  <sub>`vision.summary[1]`</sub>
- [ ] We want a cough that does not settle, wheezing or loud snoring to be checked early, rather than put up with for months.  
  <sub>`vision.full[0]`</sub>
- [ ] For long-term conditions such as asthma and COPD, we want regular reviews to be easy to keep, so your treatment can be checked and changed when needed.  
  <sub>`vision.full[1]`</sub>
- [ ] Find out about Dr. R. Suresh's training and what happens when you see him.  
  <sub>`aboutTeaser.intro`</sub>
- [ ] Send us a message to ask a question or to book a time to visit.  
  <sub>`whatsappBand.body`</sub>

#### content/questions.json

- [ ] Have another question? {call} or {message}.  
  <sub>`contact.line`</sub>
- [ ] Do I need a referral letter?  
  <sub>`items[0].question`</sub>
- [ ] Usually not.  
  <sub>`items[0].answer[0]`</sub>
- [ ] Bring your previous reports and prescriptions so the doctor can see your history.  
  <sub>`items[0].answer[1]`</sub>
- [ ] When should I get a cough checked?  
  <sub>`items[1].question`</sub>
- [ ] A cough that lasts more than three weeks is worth checking, especially if you also have breathlessness, weight loss, fever or blood in your sputum (the mucus you cough up).  
  <sub>`items[1].answer[0]`</sub>
- [ ] It helps to note when the cough started and what makes it better or worse.  
  <sub>`items[1].answer[1]`</sub>
- [ ] Is sleep apnoea treatable?  
  <sub>`items[2].question`</sub>
- [ ] Yes, there are treatments.  
  <sub>`items[2].answer[0]`</sub>
- [ ] After a sleep assessment, options may include lifestyle changes and, where needed, a breathing device you wear at night.  
  <sub>`items[2].answer[1]`</sub>
- [ ] The right option depends on what the assessment shows.  
  <sub>`items[2].answer[2]`</sub>
- [ ] How are asthma and COPD different?  
  <sub>`items[3].question`</sub>
- [ ] Asthma often starts early in life, and symptoms can change a lot from day to day.  
  <sub>`items[3].answer[0]`</sub>
- [ ] COPD usually develops over many years, often in people who smoke or who have breathed in smoke or dust.  
  <sub>`items[3].answer[1]`</sub>
- [ ] Its symptoms tend to stay, rather than come and go.  
  <sub>`items[3].answer[2]`</sub>
- [ ] Can I message the clinic on WhatsApp?  
  <sub>`items[4].question`</sub>
- [ ] You can use WhatsApp to ask questions or arrange a follow-up.  
  <sub>`items[4].answer[0]`</sub>
- [ ] For anything urgent, please call instead.  
  <sub>`items[4].answer[1]`</sub>
- [ ] What should I do in a breathing emergency?  
  <sub>`items[5].question`</sub>
- [ ] If you are struggling badly to breathe, have blue lips, or feel confused, call 112 or 108 (ambulance), or go to the nearest hospital straight away.  
  <sub>`items[5].answer[0]`</sub>
- [ ] A clinic appointment is not the place to deal with an emergency.  
  <sub>`items[5].answer[1]`</sub>

#### content/seo.json

- [ ] Dr. R. Suresh, MD (Pulmonary Medicine), treats asthma, COPD, allergy, chronic cough, tuberculosis and sleep apnoea at a clinic in Hanamkonda, Warangal.  
  <sub>`home.description`</sub>
- [ ] Consultations, follow-up care, allergy assessment, asthma and COPD management, sleep-related breathing review and TB follow-up in Hanamkonda, Warangal.  
  <sub>`services.description`</sub>
- [ ] The mission and vision of Shri Shri Pulmocare & Allergy Clinic in Hanamkonda, and how consultations, explanations, follow-up and tests are approached.  
  <sub>`whyUs.description`</sub>
- [ ] Photographs of Shri Shri Pulmocare & Allergy Clinic in Hanamkonda, Warangal, so that you know what to expect when you arrive for your first appointment.  
  <sub>`gallery.description`</sub>
- [ ] Plain-language articles on asthma, COPD, allergy, chronic cough and sleep-related breathing problems from Shri Shri Pulmocare & Allergy Clinic in Hanamkonda.  
  <sub>`blog.description`</sub>
- [ ] About Dr. R. Suresh, MBBS, MD (Pulmonary Medicine): qualifications and approach to asthma, COPD, allergy and sleep-related breathing care in Hanamkonda.  
  <sub>`about.description`</sub>
- [ ] Request an appointment with Dr. R. Suresh at Shri Shri Pulmocare & Allergy Clinic, Hanamkonda, using the form, WhatsApp or a phone call to the clinic.  
  <sub>`book.description`</sub>

#### content/services.json

- [ ] Care for lung, allergy and sleep-related breathing problems, from your first visit to follow-up.  
  <sub>`intro`</sub>
- [ ] See the doctor in person about a cough, breathlessness, wheeze (a whistling sound as you breathe), chest symptoms or allergy.  
  <sub>`items[0].text[0]`</sub>
- [ ] Return visits to check how your treatment is working, and to change it if needed.  
  <sub>`items[1].text[0]`</sub>
- [ ] The doctor goes through your symptoms and what seems to set them off at home, at work or in certain seasons.  
  <sub>`items[2].text[0]`</sub>
- [ ] Allergy tests, if the doctor advises them.  
  <sub>`items[2].test`</sub>
- [ ] Ongoing care for asthma and COPD, a long-term lung disease that makes breathing harder over time.  
  <sub>`items[3].text[0]`</sub>
- [ ] Each review checks how you use your inhaler, what sets off your symptoms and how you are doing.  
  <sub>`items[3].text[1]`</sub>
- [ ] A breathing test called spirometry, where you blow into a tube to measure how your lungs work, if the doctor advises it.  
  <sub>`items[3].test`</sub>
- [ ] A check of your snoring, daytime sleepiness and any pauses in your breathing that others have noticed at night.  
  <sub>`items[4].text[0]`</sub>
- [ ] A sleep study, which records your breathing overnight, and advice on breathing devices, if the doctor advises them.  
  <sub>`items[4].test`</sub>
- [ ] Check-ups during and after treatment for tuberculosis (TB), an infection that usually affects the lungs.  
  <sub>`items[5].text[0]`</sub>
- [ ] The doctor also checks for side effects of the medicines.  
  <sub>`items[5].text[1]`</sub>
- [ ] A chest X-ray or a sputum test, which checks the mucus you cough up, if the doctor advises it.  
  <sub>`items[5].test`</sub>
- [ ] Send a few details, and the clinic will call or message you to fix a time.  
  <sub>`book.body`</sub>

#### content/site.json

- [ ] Chest and allergy clinic of Dr. R. Suresh, MD (Pulmonary Medicine), in Hanamkonda, Warangal.  
  <sub>`description[0]`</sub>
- [ ] Care for asthma, COPD, tuberculosis, allergy, snoring and sleep apnoea.  
  <sub>`description[1]`</sub>

#### content/styleguide.json

- [ ] Breathing should not be hard work.  
  <sub>`type.specimens[0].sample`</sub>
- [ ] Asthma, allergy and sleep care in Hanamkonda.  
  <sub>`type.specimens[1].sample`</sub>
- [ ] Snoring that wakes the house  
  <sub>`type.specimens[3].sample`</sub>
- [ ] A cough that lasts two weeks or more needs a proper check.  
  <sub>`type.bodyText.sample[0]`</sub>
- [ ] In India, that check includes a test for tuberculosis.  
  <sub>`type.bodyText.sample[1]`</sub>
- [ ] Often the cause turns out to be something else, such as asthma, allergy or acid reflux.  
  <sub>`type.bodyText.sample[2]`</sub>
- [ ] Bring your old X-rays, reports and the medicines you take, so we can see what has already been tried.  
  <sub>`type.bodyText.sample[3]`</sub>
- [ ] All the medicines you take now, or their strips and bottles  
  <sub>`panels.tint.items[0]`</sub>
- [ ] Any inhalers and spacers you use, so we can check how you use them  
  <sub>`panels.tint.items[1]`</sub>
- [ ] Old X-rays, CT scans and their reports  
  <sub>`panels.tint.items[2]`</sub>
- [ ] Earlier prescriptions and hospital discharge summaries  
  <sub>`panels.tint.items[3]`</sub>

#### content/visit-process.json

- [ ] Here is what usually happens, step by step, so you know what to expect.  
  <sub>`intro`</sub>
- [ ] Arrive and register  
  <sub>`steps[0].title`</sub>
- [ ] Bring any previous prescriptions, reports and inhalers you use.  
  <sub>`steps[0].text[0]`</sub>
- [ ] Talk it through  
  <sub>`steps[1].title`</sub>
- [ ] The doctor asks about your symptoms, history and daily life.  
  <sub>`steps[1].text[0]`</sub>
- [ ] Examine and test, if needed  
  <sub>`steps[2].title`</sub>
- [ ] Some visits include a breathing test or chest examination.  
  <sub>`steps[2].text[0]`</sub>
- [ ] The doctor tells you why before doing anything.  
  <sub>`steps[2].text[1]`</sub>
- [ ] Agree a plan  
  <sub>`steps[3].title`</sub>
- [ ] You leave with written instructions and a follow-up date.  
  <sub>`steps[3].text[0]`</sub>

#### content/why-us.json

- [ ] What the clinic is working towards, and what you can expect when you visit.  
  <sub>`intro`</sub>
- [ ] Time to explain  
  <sub>`points[0].title`</sub>
- [ ] You see the doctor in person, with time to talk through your symptoms and ask your questions.  
  <sub>`points[0].text[0]`</sub>
- [ ] Explanations in plain words  
  <sub>`points[1].title`</sub>
- [ ] The doctor tells you what he thinks is happening and what each part of your plan is for, in words you can follow.  
  <sub>`points[1].text[0]`</sub>
- [ ] Follow-up on WhatsApp  
  <sub>`points[2].title`</sub>
- [ ] You can ask questions and arrange follow-up's on WhatsApp, so you know how to reach the clinic after your visit.  
  <sub>`points[2].text[0]`</sub>
- [ ] Tests only when they change treatment  
  <sub>`points[3].title`</sub>
- [ ] The doctor suggests a test only when its result could change your treatment, and tells you why first.  
  <sub>`points[3].text[0]`</sub>

### Facts to confirm (37)

#### content/about.json

- [ ] (value not supplied yet)  
  <sub>`qualifications.items[0].institution`</sub>
- [ ] (value not supplied yet)  
  <sub>`qualifications.items[0].year`</sub>
- [ ] (value not supplied yet)  
  <sub>`qualifications.items[1].institution`</sub>
- [ ] (value not supplied yet)  
  <sub>`qualifications.items[1].year`</sub>

#### content/questions.json

- [ ] Do I need a referral letter?  
  <sub>`items[0].question`</sub>
- [ ] Usually not.  
  <sub>`items[0].answer[0]`</sub>
- [ ] Bring your previous reports and prescriptions so the doctor can see your history.  
  <sub>`items[0].answer[1]`</sub>
- [ ] When should I get a cough checked?  
  <sub>`items[1].question`</sub>
- [ ] A cough that lasts more than three weeks is worth checking, especially if you also have breathlessness, weight loss, fever or blood in your sputum (the mucus you cough up).  
  <sub>`items[1].answer[0]`</sub>
- [ ] It helps to note when the cough started and what makes it better or worse.  
  <sub>`items[1].answer[1]`</sub>
- [ ] Is sleep apnoea treatable?  
  <sub>`items[2].question`</sub>
- [ ] Yes, there are treatments.  
  <sub>`items[2].answer[0]`</sub>
- [ ] After a sleep assessment, options may include lifestyle changes and, where needed, a breathing device you wear at night.  
  <sub>`items[2].answer[1]`</sub>
- [ ] The right option depends on what the assessment shows.  
  <sub>`items[2].answer[2]`</sub>
- [ ] How are asthma and COPD different?  
  <sub>`items[3].question`</sub>
- [ ] Asthma often starts early in life, and symptoms can change a lot from day to day.  
  <sub>`items[3].answer[0]`</sub>
- [ ] COPD usually develops over many years, often in people who smoke or who have breathed in smoke or dust.  
  <sub>`items[3].answer[1]`</sub>
- [ ] Its symptoms tend to stay, rather than come and go.  
  <sub>`items[3].answer[2]`</sub>
- [ ] Can I message the clinic on WhatsApp?  
  <sub>`items[4].question`</sub>
- [ ] You can use WhatsApp to ask questions or arrange a follow-up.  
  <sub>`items[4].answer[0]`</sub>
- [ ] For anything urgent, please call instead.  
  <sub>`items[4].answer[1]`</sub>
- [ ] What should I do in a breathing emergency?  
  <sub>`items[5].question`</sub>
- [ ] If you are struggling badly to breathe, have blue lips, or feel confused, call 112 or 108 (ambulance), or go to the nearest hospital straight away.  
  <sub>`items[5].answer[0]`</sub>
- [ ] A clinic appointment is not the place to deal with an emergency.  
  <sub>`items[5].answer[1]`</sub>

#### content/services.json

- [ ] Allergy tests, if the doctor advises them.  
  <sub>`items[2].test`</sub>
- [ ] A breathing test called spirometry, where you blow into a tube to measure how your lungs work, if the doctor advises it.  
  <sub>`items[3].test`</sub>
- [ ] A sleep study, which records your breathing overnight, and advice on breathing devices, if the doctor advises them.  
  <sub>`items[4].test`</sub>
- [ ] A chest X-ray or a sputum test, which checks the mucus you cough up, if the doctor advises it.  
  <sub>`items[5].test`</sub>

#### content/visit-process.json

- [ ] Arrive and register  
  <sub>`steps[0].title`</sub>
- [ ] Bring any previous prescriptions, reports and inhalers you use.  
  <sub>`steps[0].text[0]`</sub>
- [ ] Talk it through  
  <sub>`steps[1].title`</sub>
- [ ] The doctor asks about your symptoms, history and daily life.  
  <sub>`steps[1].text[0]`</sub>
- [ ] Examine and test, if needed  
  <sub>`steps[2].title`</sub>
- [ ] Some visits include a breathing test or chest examination.  
  <sub>`steps[2].text[0]`</sub>
- [ ] The doctor tells you why before doing anything.  
  <sub>`steps[2].text[1]`</sub>
- [ ] Agree a plan  
  <sub>`steps[3].title`</sub>
- [ ] You leave with written instructions and a follow-up date.  
  <sub>`steps[3].text[0]`</sub>

<!-- drafts:end -->
