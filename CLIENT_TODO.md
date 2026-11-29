# Client to-do

Things we need from Dr. Suresh or the clinic before launch. Tick each item when it is settled.

## Launch checklist

The site is hidden from search engines until launch (`content/site.json` → `SITE_INDEXABLE` is `false`). Set it to `true` only when every item below is ticked, then rebuild and deploy.

- [ ] Final website address chosen and set (`content/site.json` → `url`).
- [ ] Clinic hours supplied and `hours.confirmed` set to `true`.
- [ ] Address confirmed and `address.verified` set to `true`.
- [ ] Medical registration number supplied.
- [ ] Doctor's training details (institution and year) confirmed.
- [ ] Privacy notice and terms of use completed and reviewed.
- [ ] Cough timing chosen (see "Facts to supply or confirm").
- [ ] Doctor's photo confirmed against the NMC guidelines (see "Compliance decisions").
- [ ] Gallery photos showing people approved, with consent (see "Clinic photos").
- [ ] `npm run drafts:check` passes.

## Facts to supply or confirm

- [x] **Website address**: https://drrsuresh.vercel.app (`content/site.json` → `url`; a `SITE_URL` setting on the host overrides it).
- [ ] **Map coordinates of the entrance**, from Google Maps (right-click the pin), for search results (`address.latitude`, `address.longitude`).
- [x] **Phone number**: +91 77026 59492 (`content/site.json` → `contact.phone`, stored once)
- [x] **WhatsApp number**: the same number; the link is built from `contact.phone`
- [ ] **Clinic hours** for each day, including Sunday and any lunch break, plus a one-line summary for the footer (`hours.week`, `hours.summary`, then set `hours.confirmed` to `true`)
- [ ] **Doctor's photograph.** See "Compliance decisions" below. Replaced with a real studio photograph, `/dr-suresh-portrait.jpg` (the earlier image looked AI-generated). Still to be confirmed against the guidelines before launch (`doctor.photo`)
- [ ] **Address check.** Hotel name supplied: now "beside Hotel Shreya". Please confirm every line as it should appear (`address.lines`)
- [ ] **Google Maps link** to the clinic's own listing, so "Get directions" lands on the right door (`address.mapsPlaceUrl`). Until then, directions search for the clinic name and address.
- [ ] **Nearest landmark** patients would recognise (`address.landmark`)
- [ ] **Parking**, only if there is something useful to say (`address.parking`). Left blank, nothing shows.
- [ ] **Address confirmed.** The address, map and directions already show on the live site, so please check them first. Once every line is right, set `address.verified` to `true`. Until then the address stays out of the search-engine data on the home page.
- [ ] **Booking on WhatsApp.** The hero's "Book a consultation" opens WhatsApp with a message already typed. Confirm WhatsApp is how the clinic wants bookings, which number answers it, and who replies. The header's "Book a visit" and the buttons on /services lead to the form on /book instead.
- [ ] **Follow-ups on WhatsApp.** The hero says "Consultations in person. Follow-ups can be arranged on WhatsApp." Confirm this is true before launch (`content/hero.json` → `reassurance`).
- [ ] **Languages the doctor consults in.** No longer shown anywhere (the qualification strip under the hero was removed). Tell us if you would like them added elsewhere.
- [ ] **Headline choice.** Five headline options are listed in `content/hero.json` → `_headlineAlternatives`.
- [ ] **Tests and equipment on /services.** Confirm which tests the clinic offers. Each is marked `[CONFIRM WITH CLINIC]` in `content/services.json` and stays off the live site until the marker is removed.
- [ ] **Clinic photos** for /gallery. All six photos are shown: entrance, pharmacy, waiting area, consultation room, examination and outside. Four of them show people: the doctor (consultation room, examination), a patient (examination), staff and patients (pharmacy, waiting area). Before launch, the doctor and compliance adviser should approve these against the NMC guidelines, and everyone identifiable should have consented. Otherwise, replace them with photos of the rooms with nobody in them. /gallery shows "Photos coming soon" whenever it has fewer than 3 photos.
- [ ] **Blog.** Not in the menu, the footer or the sitemap, and kept out of search; /blog still works by its address. No article is published, so /blog says "Articles coming soon". `content/blog/sample-post.json` is a layout sample only: delete it or replace it before the first real article.
- [ ] **Cough timing:** "more than three weeks" on /services and "two weeks or more" on the cough card. Doctor to choose one.
- [ ] **Booking form service.** Choose where booking requests go (a form service or the clinic's own system) and who reads them, then set `content/booking.json` → `endpoint`. Until then the form validates but sends nothing; patients are asked to call or WhatsApp.
- [ ] **Privacy notice and terms of use.** Drafts are in `content/privacy.json` and `content/terms.json`. Until every bracketed detail is filled, the live site keeps showing "This page is being prepared"; review mode shows the drafts.
- [ ] Lawyer to review privacy notice and terms before launch.
- [ ] Fill [GRIEVANCE_OFFICER_NAME], [GRIEVANCE_EMAIL], [RETENTION_PERIOD] and [DATE_OF_PUBLICATION].
- [ ] Fill [FORM_SERVICE] in the privacy notice with the booking form service, once chosen (see "Booking form service" above).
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

- [ ] **Button colour.** White text on the specified clay `#B8704F` is 3.8:1, below the 4.5:1 accessibility minimum. Approve the deepened clay `#9A5638` (5.6:1), or keep the original with larger, bold button text. See the "Buttons" block on `/styleguide` (shown with `npm run dev` only).

## Sentences and facts awaiting approval

Every clinical sentence on the site starts as `[DRAFT]` in `/content`. To approve one, the doctor reads it and we remove the `[DRAFT]` marker.
Facts awaiting the clinic are marked `[CONFIRM]`, or `[CONFIRM WITH CLINIC]` for a test or piece of equipment. Review mode (`NEXT_PUBLIC_REVIEW_MODE=true`) outlines them in yellow. On the live site a `[CONFIRM]` sentence shows plainly and a bare `[CONFIRM]` with no value is hidden; the years band and any `[CONFIRM WITH CLINIC]` item stay hidden until the marker is removed.
Run `npm run drafts:check` before launch; it fails while any `[DRAFT]` or `[CONFIRM]` remains.

<!-- drafts:start -->

Generated by `npm run drafts`; do not edit by hand.

### Draft sentences for the doctor to approve (253)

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

- [ ] Not sure which one you have? Tell the doctor your symptoms at your visit.  
  <sub>`intro`</sub>
- [ ] Send us your symptoms, and the clinic will help you decide where to start.  
  <sub>`notSure.body`</sub>
- [ ] Breathing and airway conditions  
  <sub>`groups[0].heading`</sub>
- [ ] Lung and chest-lining conditions  
  <sub>`groups[1].heading`</sub>
- [ ] Follow-up care  
  <sub>`groups[2].heading`</sub>
- [ ] The airways swell and narrow, so your chest feels tight and your breathing wheezy.  
  <sub>`items[0].explanation[0]`</sub>
- [ ] Night-time cough  
  <sub>`items[0].signs[0]`</sub>
- [ ] Wheeze after exercise or cold air  
  <sub>`items[0].signs[1]`</sub>
- [ ] Breathlessness with colds  
  <sub>`items[0].signs[2]`</sub>
- [ ] Infographic on asthma: a normal airway beside an asthmatic airway, with triggers, symptoms and management.  
  <sub>`items[0].image.alt`</sub>
- [ ] Long-term damage to the airways, usually from smoking or smoke from cooking fires.  
  <sub>`items[1].explanation[0]`</sub>
- [ ] Breathlessness on stairs  
  <sub>`items[1].signs[0]`</sub>
- [ ] Morning cough with phlegm  
  <sub>`items[1].signs[1]`</sub>
- [ ] Chest infections that are slow to clear  
  <sub>`items[1].signs[2]`</sub>
- [ ] Infographic on COPD: healthy and damaged air sacs, with causes, symptoms and management.  
  <sub>`items[1].image.alt`</sub>
- [ ] Your body over-reacts to dust, pollen or mould, causing sneezing and a dry cough.  
  <sub>`items[2].explanation[0]`</sub>
- [ ] Sneezing or a runny nose in certain seasons  
  <sub>`items[2].signs[0]`</sub>
- [ ] A dry cough, often at night  
  <sub>`items[2].signs[1]`</sub>
- [ ] Itchy eyes or throat  
  <sub>`items[2].signs[2]`</sub>
- [ ] Infographic on allergy and allergic cough: common triggers, symptoms and management.  
  <sub>`items[2].image.alt`</sub>
- [ ] A cough that lasts two weeks or more needs a proper check, not another cough syrup.  
  <sub>`items[3].explanation[0]`</sub>
- [ ] A cough for two weeks or more  
  <sub>`items[3].signs[0]`</sub>
- [ ] Coughing that disturbs your sleep  
  <sub>`items[3].signs[1]`</sub>
- [ ] Throat-clearing that keeps returning  
  <sub>`items[3].signs[2]`</sub>
- [ ] Infographic on chronic cough: common causes, warning signs and when to seek care.  
  <sub>`items[3].image.alt`</sub>
- [ ] Widened, damaged airways lead to mucus build-up and repeated chest infections.  
  <sub>`items[4].explanation[0]`</sub>
- [ ] Persistent cough  
  <sub>`items[4].signs[0]`</sub>
- [ ] A lot of phlegm  
  <sub>`items[4].signs[1]`</sub>
- [ ] Repeated chest infections  
  <sub>`items[4].signs[2]`</sub>
- [ ] Infographic on bronchiectasis: a normal airway beside a widened airway with mucus, with symptoms, tests and treatment.  
  <sub>`items[4].image.alt`</sub>
- [ ] A lung infection caused by bacteria, viruses or fungi.  
  <sub>`items[5].explanation[0]`</sub>
- [ ] Treatment depends on the cause.  
  <sub>`items[5].explanation[1]`</sub>
- [ ] Fever  
  <sub>`items[5].signs[0]`</sub>
- [ ] Cough with phlegm  
  <sub>`items[5].signs[1]`</sub>
- [ ] Chest pain or breathlessness  
  <sub>`items[5].signs[2]`</sub>
- [ ] Infographic comparing bacterial, viral and fungal pneumonia: causes, symptoms and treatment.  
  <sub>`items[5].image.alt`</sub>
- [ ] The throat narrows during sleep, so breathing stops and starts through the night.  
  <sub>`items[6].explanation[0]`</sub>
- [ ] Loud snoring with pauses  
  <sub>`items[6].signs[0]`</sub>
- [ ] Waking unrefreshed  
  <sub>`items[6].signs[1]`</sub>
- [ ] Sleepiness during the day  
  <sub>`items[6].signs[2]`</sub>
- [ ] Infographic on snoring and sleep apnoea: an open airway beside a blocked airway, with signs, risk factors and management.  
  <sub>`items[6].image.alt`</sub>
- [ ] The lung tissue becomes inflamed and scarred, which makes breathing harder.  
  <sub>`items[7].explanation[0]`</sub>
- [ ] Dry cough  
  <sub>`items[7].signs[0]`</sub>
- [ ] Breathlessness that slowly gets worse  
  <sub>`items[7].signs[1]`</sub>
- [ ] Tiredness  
  <sub>`items[7].signs[2]`</sub>
- [ ] Infographic on interstitial lung disease: a healthy lung beside a scarred lung, with symptoms, causes, tests and treatment.  
  <sub>`items[7].image.alt`</sub>
- [ ] Fluid builds up between the lung and the chest wall.  
  <sub>`items[8].explanation[0]`</sub>
- [ ] Breathlessness  
  <sub>`items[8].signs[0]`</sub>
- [ ] Chest pain  
  <sub>`items[8].signs[1]`</sub>
- [ ] Cough or fever  
  <sub>`items[8].signs[2]`</sub>
- [ ] Infographic on pleural effusion: fluid between the lung and the chest wall, with causes, symptoms, tests and treatment.  
  <sub>`items[8].image.alt`</sub>
- [ ] Abnormal cells grow out of control in the lung.  
  <sub>`items[9].explanation[0]`</sub>
- [ ] Treatment depends on the type and stage.  
  <sub>`items[9].explanation[1]`</sub>
- [ ] A cough that does not go away  
  <sub>`items[9].signs[0]`</sub>
- [ ] Coughing up blood  
  <sub>`items[9].signs[1]`</sub>
- [ ] Unexplained weight loss  
  <sub>`items[9].signs[2]`</sub>
- [ ] Infographic on lung cancer: causes, types and ways to reduce risk.  
  <sub>`items[9].image.alt`</sub>
- [ ] Check-ups during and after TB treatment, to follow progress and side effects.  
  <sub>`items[10].explanation[0]`</sub>
- [ ] Cough or fever that returns  
  <sub>`items[10].signs[0]`</sub>
- [ ] Weight loss or poor appetite  
  <sub>`items[10].signs[1]`</sub>
- [ ] Side effects of the medicines  
  <sub>`items[10].signs[2]`</sub>
- [ ] Infographic on TB follow-up: why it matters, what it includes and tips during treatment.  
  <sub>`items[10].image.alt`</sub>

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

#### content/privacy.json

- [ ] This notice explains what this website collects, why, and the choices you have.  
  <sub>`intro`</sub>
- [ ] Who we are  
  <sub>`sections[0].heading`</sub>
- [ ] This website belongs to Shri Shri Pulmocare & Allergy Clinic, the clinic of Dr. R. Suresh, at {address}. Phone: {phone}.  
  <sub>`sections[0].paragraphs[0]`</sub>
- [ ] For any question or complaint about your personal data, contact our grievance officer, [GRIEVANCE_OFFICER_NAME], at [GRIEVANCE_EMAIL].  
  <sub>`sections[0].paragraphs[1]`</sub>
- [ ] What we collect  
  <sub>`sections[1].heading`</sub>
- [ ] Only what you choose to give us:  
  <sub>`sections[1].paragraphs[0]`</sub>
- [ ] Through the booking form: your name and phone number, and, if you add them, your age, reason for visit, preferred day and a message.  
  <sub>`sections[1].list[0]`</sub>
- [ ] Through WhatsApp or a phone call: what you tell us or send us.  
  <sub>`sections[1].list[1]`</sub>
- [ ] What we do not collect  
  <sub>`sections[2].heading`</sub>
- [ ] The website does not ask for medical records. It does not save what you type into the form on your device.  
  <sub>`sections[2].paragraphs[0]`</sub>
- [ ] Why we use it  
  <sub>`sections[3].heading`</sub>
- [ ] To contact you, arrange your appointment and answer your questions. We do not sell your data, share it for advertising or use it for marketing.  
  <sub>`sections[3].paragraphs[0]`</sub>
- [ ] Your consent  
  <sub>`sections[4].heading`</sub>
- [ ] Before you send the booking form, you tick a box to agree to be contacted about your appointment. You can withdraw this consent by calling the clinic or writing to the grievance officer. Withdrawing does not affect care you have already received.  
  <sub>`sections[4].paragraphs[0]`</sub>
- [ ] Other services  
  <sub>`sections[5].heading`</sub>
- [ ] Some parts of this website use services run by others, whose own privacy policies apply.  
  <sub>`sections[5].paragraphs[0]`</sub>
- [ ] Booking form: when you send it, your details go to [FORM_SERVICE], which delivers them to the clinic.  
  <sub>`sections[5].list[0]`</sub>
- [ ] WhatsApp: the WhatsApp buttons open WhatsApp with a message ready for you to send.  
  <sub>`sections[5].list[1]`</sub>
- [ ] Google Maps: the map on the home page loads from Google when you scroll to it. The directions links open Google Maps.  
  <sub>`sections[5].list[2]`</sub>
- [ ] YouTube and Instagram: nothing is sent unless you click their links.  
  <sub>`sections[5].list[3]`</sub>
- [ ] Cookies and analytics  
  <sub>`sections[6].heading`</sub>
- [ ] This website sets no cookies of its own and uses no analytics or tracking tools. When the Google map loads, Google receives your IP address and the page address, and may set its own cookies.  
  <sub>`sections[6].paragraphs[0]`</sub>
- [ ] How long we keep it  
  <sub>`sections[7].heading`</sub>
- [ ] We keep booking requests and messages for [RETENTION_PERIOD] after your last contact with us, unless the law requires us to keep them longer. Medical records from your care are kept as the clinic’s legal duties require.  
  <sub>`sections[7].paragraphs[0]`</sub>
- [ ] Security  
  <sub>`sections[8].heading`</sub>
- [ ] This website uses HTTPS, so the details you send through it are encrypted on the way. No method of sending or storing data is completely secure.  
  <sub>`sections[8].paragraphs[0]`</sub>
- [ ] Children  
  <sub>`sections[9].heading`</sub>
- [ ] The booking form is meant for adults. To book for a child, a parent or guardian should fill it in.  
  <sub>`sections[9].paragraphs[0]`</sub>
- [ ] Your rights  
  <sub>`sections[10].heading`</sub>
- [ ] Under India’s Digital Personal Data Protection Act, 2023, you can ask what personal data we hold about you, and ask us to correct or delete it. To do this, or to make a complaint, contact the grievance officer, [GRIEVANCE_OFFICER_NAME], at [GRIEVANCE_EMAIL]. If you are not satisfied with the reply, you can complain to the Data Protection Board of India.  
  <sub>`sections[10].paragraphs[0]`</sub>
- [ ] Changes to this notice  
  <sub>`sections[11].heading`</sub>
- [ ] We may update this notice. The date below shows the latest version.  
  <sub>`sections[11].paragraphs[0]`</sub>
- [ ] Last updated: [DATE_OF_PUBLICATION]  
  <sub>`updated`</sub>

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
- [ ] How Shri Shri Pulmocare & Allergy Clinic, Hanamkonda, collects, uses and protects the details you share through this website, and the choices you have.  
  <sub>`privacy.description`</sub>
- [ ] The terms for using the website of Shri Shri Pulmocare & Allergy Clinic in Hanamkonda: general information only, booking requests, emergencies and links.  
  <sub>`terms.description`</sub>

#### content/services.json

- [ ] Care for lung, allergy and sleep-related breathing problems.  
  <sub>`intro`</sub>
- [ ] See the doctor about a cough, breathlessness, wheeze, chest symptoms or allergy.  
  <sub>`items[0].text[0]`</sub>
- [ ] Return visits to check your treatment, and change it if needed.  
  <sub>`items[1].text[0]`</sub>
- [ ] A look at your symptoms and what sets them off.  
  <sub>`items[2].text[0]`</sub>
- [ ] Allergy tests, if the doctor advises them.  
  <sub>`items[2].test`</sub>
- [ ] Regular reviews of your symptoms, triggers and inhaler technique.  
  <sub>`items[3].text[0]`</sub>
- [ ] Spirometry, a breathing test, if the doctor advises it.  
  <sub>`items[3].test`</sub>
- [ ] A check of snoring, daytime sleepiness and pauses in breathing at night.  
  <sub>`items[4].text[0]`</sub>
- [ ] An overnight sleep study, if the doctor advises it.  
  <sub>`items[4].test`</sub>
- [ ] Check-ups during and after TB treatment, including side effects of the medicines.  
  <sub>`items[5].text[0]`</sub>
- [ ] A chest X-ray or sputum test, if the doctor advises it.  
  <sub>`items[5].test`</sub>
- [ ] A yearly flu vaccine is recommended for adults, and a pneumococcal vaccine from age 50 or with certain medical conditions.  
  <sub>`items[6].text[0]`</sub>
- [ ] Ask the doctor for a vaccine schedule.  
  <sub>`items[6].text[1]`</sub>
- [ ] Infographic on flu and pneumococcal vaccines for adults.  
  <sub>`items[6].image.alt`</sub>
- [ ] Tests and procedures  
  <sub>`tests.heading`</sub>
- [ ] The doctor may advise one of these.  
  <sub>`tests.intro`</sub>
- [ ] Blow into a tube to measure how well your lungs work.  
  <sub>`tests.items[0].text[0]`</sub>
- [ ] Infographic on spirometry and the FeNO breath test.  
  <sub>`tests.items[0].image.alt`</sub>
- [ ] A breath test that measures airway inflammation.  
  <sub>`tests.items[1].text[0]`</sub>
- [ ] A detailed scan of the lungs and chest.  
  <sub>`tests.items[2].text[0]`</sub>
- [ ] A thin camera tube to look inside the airways.  
  <sub>`tests.items[3].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[3].text[1]`</sub>
- [ ] Infographic on bronchoscopy: a thin camera tube passed into the airways, and what it is used for.  
  <sub>`tests.items[3].image.alt`</sub>
- [ ] A small camera to look at the lining of the lung.  
  <sub>`tests.items[4].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[4].text[1]`</sub>
- [ ] Infographic on medical thoracoscopy: a small camera looking at the lining around the lung, and what it helps diagnose.  
  <sub>`tests.items[4].image.alt`</sub>
- [ ] A needle to remove fluid from around the lung.  
  <sub>`tests.items[5].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[5].text[1]`</sub>
- [ ] Infographic on thoracentesis: a needle draining fluid from around the lung.  
  <sub>`tests.items[5].image.alt`</sub>
- [ ] A tube to drain air, fluid or pus from the chest.  
  <sub>`tests.items[6].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[6].text[1]`</sub>
- [ ] Infographic on chest tube insertion: a tube draining the chest into a collection bottle, and when it is used.  
  <sub>`tests.items[6].image.alt`</sub>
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

#### content/terms.json

- [ ] By using this website, you agree to these terms.  
  <sub>`intro`</sub>
- [ ] Using this website  
  <sub>`sections[0].heading`</sub>
- [ ] This website gives information about Shri Shri Pulmocare & Allergy Clinic and its services. Please use it lawfully, and do not try to disrupt or damage it.  
  <sub>`sections[0].paragraphs[0]`</sub>
- [ ] Not medical advice  
  <sub>`sections[1].heading`</sub>
- [ ] Everything on this website is general information. It does not replace a consultation with a doctor. Using the website, or sending the booking form, does not create a doctor–patient relationship.  
  <sub>`sections[1].paragraphs[0]`</sub>
- [ ] Emergencies  
  <sub>`sections[2].heading`</sub>
- [ ] In a breathing emergency, call 112 or 108 (ambulance), or go to the nearest hospital. Do not use the booking form, WhatsApp or email for an emergency.  
  <sub>`sections[2].paragraphs[0]`</sub>
- [ ] Booking requests  
  <sub>`sections[3].heading`</sub>
- [ ] Sending the booking form is a request, not an appointment. Your appointment is confirmed only when the clinic contacts you with a time.  
  <sub>`sections[3].paragraphs[0]`</sub>
- [ ] Accuracy  
  <sub>`sections[4].heading`</sub>
- [ ] We keep the information here up to date, but fees, hours and services can change. Please call the clinic on {phone} to confirm before you visit.  
  <sub>`sections[4].paragraphs[0]`</sub>
- [ ] Our content  
  <sub>`sections[5].heading`</sub>
- [ ] The text, images and logos on this website belong to the clinic or are used with permission. Do not copy them for commercial use.  
  <sub>`sections[5].paragraphs[0]`</sub>
- [ ] Links to other websites  
  <sub>`sections[6].heading`</sub>
- [ ] This website links to services run by others, including Google Maps, WhatsApp, YouTube and Instagram. We are not responsible for their content or how they handle your data.  
  <sub>`sections[6].paragraphs[0]`</sub>
- [ ] Liability  
  <sub>`sections[7].heading`</sub>
- [ ] To the extent the law allows, the clinic is not liable for any loss arising from using this website or from relying on its general information.  
  <sub>`sections[7].paragraphs[0]`</sub>
- [ ] Governing law  
  <sub>`sections[8].heading`</sub>
- [ ] These terms are governed by the laws of India. The courts at Warangal, Telangana have jurisdiction over any dispute.  
  <sub>`sections[8].paragraphs[0]`</sub>
- [ ] Changes to these terms  
  <sub>`sections[9].heading`</sub>
- [ ] We may update these terms. The date below shows the latest version.  
  <sub>`sections[9].paragraphs[0]`</sub>
- [ ] Last updated: [DATE_OF_PUBLICATION]  
  <sub>`updated`</sub>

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

### Facts to confirm (50)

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
- [ ] Spirometry, a breathing test, if the doctor advises it.  
  <sub>`items[3].test`</sub>
- [ ] An overnight sleep study, if the doctor advises it.  
  <sub>`items[4].test`</sub>
- [ ] A chest X-ray or sputum test, if the doctor advises it.  
  <sub>`items[5].test`</sub>
- [ ] A yearly flu vaccine is recommended for adults, and a pneumococcal vaccine from age 50 or with certain medical conditions.  
  <sub>`items[6].text[0]`</sub>
- [ ] Ask the doctor for a vaccine schedule.  
  <sub>`items[6].text[1]`</sub>
- [ ] Blow into a tube to measure how well your lungs work.  
  <sub>`tests.items[0].text[0]`</sub>
- [ ] A breath test that measures airway inflammation.  
  <sub>`tests.items[1].text[0]`</sub>
- [ ] A detailed scan of the lungs and chest.  
  <sub>`tests.items[2].text[0]`</sub>
- [ ] A thin camera tube to look inside the airways.  
  <sub>`tests.items[3].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[3].text[1]`</sub>
- [ ] A small camera to look at the lining of the lung.  
  <sub>`tests.items[4].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[4].text[1]`</sub>
- [ ] A needle to remove fluid from around the lung.  
  <sub>`tests.items[5].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[5].text[1]`</sub>
- [ ] A tube to drain air, fluid or pus from the chest.  
  <sub>`tests.items[6].text[0]`</sub>
- [ ] Arranged or referred by the clinic.  
  <sub>`tests.items[6].text[1]`</sub>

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
