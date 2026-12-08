# Asset Inventory

All images used by the site are stored locally under `public/assets/` (no hot-linking in production). Every asset below was downloaded from the official page <https://www.sathyabama.ac.in/academics/schools/school-computing> and its theme files in December 2026. The machine-readable version is `public/assets/asset-manifest.json`.

> **Institutional approval required.** Every file here is the property of Sathyabama Institute of Science and Technology. Logos, ranking badges, student testimonial photographs and names, alumni photographs and event photographs must be cleared by the university (Public Relations / IQAC) before this site is published anywhere outside the department review.

**Total:** 188 files, 27.1 MB after optimisation. Large photos were resized (max 1400 px wide, banners 2400 px, testimonials 600 px) and re-compressed; nothing was cropped or altered in content.

Run `npm run check:assets` to confirm every path referenced in the code exists.

## Summary by folder

| Folder | Files | Used in | Approval sensitivity |
|---|---:|---|---|
| `branding/` | 8 | Header / footer logo; Header ranking & accreditation rotator | High: logos, accreditation and ranking badges |
| `icons/` | 18 | Connect bar - App Store badge; Connect bar - Google Play badge; Programme Offered card icon; Theme UI icon | Low: theme UI icons |
| `banners/` | 2 | School introduction | Medium: official banners |
| `recruiters/` | 55 | Our Top Recruiters marquee; Placement | High: third-party company logos |
| `students/` | 22 | Student Testimonials marquee | High: student photos and names |
| `research/` | 3 | Research tabs | Low |
| `facilities/` | 6 | Insights - Facilities; Sathyabama Centre for Advanced Studies (SCAS) | Low |
| `collaborations/` | 24 | Insights - Collaboration and MoUs; Professional Activities; Semester Abroad Programmes | High: partner logos |
| `laboratories/` | 7 | Laboratories | Medium |
| `events/` | 33 | Events; Frontier Lecture Series | Medium: photos may show people |
| `academics/` | 5 | Certification Courses | Low |
| `alumni/` | 5 | Distinguished Alumni | High: named people |
| `faculty/` | 0 | Reserved for AI & ML material | n/a: empty, awaiting approved faculty photos |
| `department/` | 0 | Reserved for AI & ML material | n/a: empty, awaiting AI & ML photos |

## Missing assets (placeholders shown on the page)

| Needed | Where it appears | Marker |
|---|---|---|
| AI & ML laboratory photographs | Laboratories accordion | `[IMAGE REQUIRED — AI & ML LABORATORY]` |
| AI & ML event photographs | Events accordion, "AI & ML Events" group | `[PLACEHOLDER — DEPARTMENT TO PROVIDE]` |
| Approved faculty photographs (if a faculty section is wanted) | not shown yet | `[AWAITING FACULTY APPROVAL]` |
| AI & ML specific banner (optional) | Top of page | currently the official School of Computing banners |

## Full list


### branding/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/branding/sathyabama-logo.svg` | vector | Header / footer logo | <https://www.sathyabama.ac.in/themes/custom/sathyabama/logo.svg> |
| `/assets/branding/rot-logo_0005_logo.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0005_logo.jpg> |
| `/assets/branding/rot-logo_0003_NIRF.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0003_NIRF.jpg> |
| `/assets/branding/rot-logo_0004_National_Board_of_Accreditation.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0004_National_Board_of_Accreditation.jpg> |
| `/assets/branding/rot-logo_0002_QSAsia--logo-1623329081417.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0002_QSAsia%20-logo-1623329081417.jpg> |
| `/assets/branding/rot-logo_0001_QSWUR-logo-1623329081417.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0001_QSWUR-logo-1623329081417.jpg> |
| `/assets/branding/rot-logo_0000_Timesnow-Sathyabama-Raking.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0000_Timesnow%20Sathyabama%20Raking.jpg> |
| `/assets/branding/rot-logo_0006_ABET.jpg` | 140x80 | Header ranking & accreditation rotator | <https://www.sathyabama.ac.in/sites/default/files/2023-11/rot-logo_0006_ABET.jpg> |

### icons/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/icons/app-store-badge.png` | 98x34 | Connect bar - App Store badge | <https://www.sathyabama.ac.in/sites/default/files/inline-images/sb_store-apple.png> |
| `/assets/icons/google-play-badge.png` | 109x33 | Connect bar - Google Play badge | <https://www.sathyabama.ac.in/sites/default/files/inline-images/sb_store-android.png> |
| `/assets/icons/sb_social-1.svg` | vector | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_social-1.svg> |
| `/assets/icons/sb_social-2.png` | 274x90 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_social-2.png> |
| `/assets/icons/flash.png` | 512x512 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/flash.png> |
| `/assets/icons/home.png` | 512x512 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/home.png> |
| `/assets/icons/sb_plus.png` | 24x24 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_plus.png> |
| `/assets/icons/sb_minus.png` | 24x24 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_minus.png> |
| `/assets/icons/sb_call.png` | 32x32 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_call.png> |
| `/assets/icons/sb_email.png` | 32x32 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_email.png> |
| `/assets/icons/sb_drop-2.svg` | vector | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_drop-2.svg> |
| `/assets/icons/sb_top-button.svg` | vector | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_top-button.svg> |
| `/assets/icons/whatsapp_wht.png` | 417x408 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/whatsapp_wht.png> |
| `/assets/icons/whatsapp.png` | 2050x2050 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/whatsapp.png> |
| `/assets/icons/closeicon.png` | 64x64 | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/closeicon.png> |
| `/assets/icons/sb_button-arrow-2.svg` | vector | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_button-arrow-2.svg> |
| `/assets/icons/sb_link.svg` | vector | Theme UI icon | <https://www.sathyabama.ac.in/themes/custom/sathyabama/images/sb_link.svg> |
| `/assets/icons/programme-cap-icon.png` | 197x205 | Programme Offered card icon | <https://www.sathyabama.ac.in/sites/default/files/2019-11/Education-certification-yellow.png> |

### banners/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/banners/Computing_0.jpg` | 6000x1500 | School introduction | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Computing_0.jpg> |
| `/assets/banners/SIST---Computing-Web-Banner--1600x600px-.jpg` | 1600x600 | School introduction | <https://www.sathyabama.ac.in/sites/default/files/inline-images/SIST---Computing-Web-Banner-%281600x600px%29.jpg> |

### recruiters/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/recruiters/recruiter-01.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/1.png> |
| `/assets/recruiters/recruiter-02.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/2.png> |
| `/assets/recruiters/recruiter-03.png` | 308x131 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/3.png> |
| `/assets/recruiters/recruiter-04.png` | 308x131 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/4.png> |
| `/assets/recruiters/recruiter-05.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/5.png> |
| `/assets/recruiters/recruiter-06.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/6.png> |
| `/assets/recruiters/recruiter-07.png` | 320x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/7.png> |
| `/assets/recruiters/recruiter-08.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/8.png> |
| `/assets/recruiters/recruiter-09.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/9.png> |
| `/assets/recruiters/recruiter-10.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/10.png> |
| `/assets/recruiters/recruiter-11.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/11.png> |
| `/assets/recruiters/recruiter-12.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/12.png> |
| `/assets/recruiters/recruiter-13.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/13.png> |
| `/assets/recruiters/recruiter-14.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/14.png> |
| `/assets/recruiters/recruiter-15.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/15.png> |
| `/assets/recruiters/recruiter-16.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/16.png> |
| `/assets/recruiters/recruiter-17.png` | 321x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/17.png> |
| `/assets/recruiters/recruiter-18.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/18.png> |
| `/assets/recruiters/recruiter-19.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/19.png> |
| `/assets/recruiters/recruiter-20.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/20.png> |
| `/assets/recruiters/recruiter-21.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/21.png> |
| `/assets/recruiters/recruiter-22.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/22.png> |
| `/assets/recruiters/recruiter-23.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/23.png> |
| `/assets/recruiters/recruiter-24.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/24.png> |
| `/assets/recruiters/recruiter-25.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/25.png> |
| `/assets/recruiters/recruiter-26.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/26.png> |
| `/assets/recruiters/recruiter-27.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/27.png> |
| `/assets/recruiters/recruiter-28.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/28.png> |
| `/assets/recruiters/recruiter-29.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/29.png> |
| `/assets/recruiters/recruiter-30.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/30.png> |
| `/assets/recruiters/recruiter-31.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/31.png> |
| `/assets/recruiters/recruiter-32.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/32.png> |
| `/assets/recruiters/recruiter-33.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/33.png> |
| `/assets/recruiters/recruiter-34.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/34.png> |
| `/assets/recruiters/recruiter-35.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/35.png> |
| `/assets/recruiters/recruiter-36.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/36.png> |
| `/assets/recruiters/recruiter-37.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/37.png> |
| `/assets/recruiters/recruiter-38.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/38.png> |
| `/assets/recruiters/recruiter-39.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/39.png> |
| `/assets/recruiters/recruiter-40.png` | 308x130 | Our Top Recruiters marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/40.png> |
| `/assets/recruiters/our-top-recruiters_2.jpg` | 1205x1370 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/our%20top%20recruiters_2.jpg> |
| `/assets/recruiters/CTC-2.png` | 322x390 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/CTC-2.png> |
| `/assets/recruiters/CTC_0.jpg` | 452x640 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/CTC_0.jpg> |
| `/assets/recruiters/2016_2020_b_sel_0.jpg` | 960x720 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/2016_2020_b_sel_0.jpg> |
| `/assets/recruiters/Amazon_0.jpg` | 1296x823 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Amazon_0.jpg> |
| `/assets/recruiters/Capgemini.jpg` | 1440x919 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Capgemini.jpg> |
| `/assets/recruiters/HCL-Select-1.jpg` | 1296x825 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/HCL-Select-1.jpg> |
| `/assets/recruiters/HumanResocia.jpg` | 1440x916 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/HumanResocia.jpg> |
| `/assets/recruiters/Seimens.jpg` | 1440x913 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Seimens.jpg> |
| `/assets/recruiters/TCS-PLACEMENT_sel.jpg` | 1037x661 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/TCS%20PLACEMENT_sel.jpg> |
| `/assets/recruiters/WIPRO-PLACEMENT_SEL.jpg` | 864x547 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/WIPRO%20PLACEMENT_SEL.jpg> |
| `/assets/recruiters/CTS-PLACEMENT-2018sel.jpg` | 1107x703 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/CTS%20PLACEMENT%202018sel.jpg> |
| `/assets/recruiters/CTS-PLACEMENT-sel.jpg` | 830x526 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/CTS%20PLACEMENT-sel.jpg> |
| `/assets/recruiters/placement.jpg` | 1024x683 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/placement.jpg> |
| `/assets/recruiters/entrepreneurs2.jpg` | 679x767 | Placement | <https://www.sathyabama.ac.in/sites/default/files/inline-images/entrepreneurs2.jpg> |

### students/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/students/2023-Testimonial-Amazon-CSE-2-.jpg` | 540x540 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2023-01/2023-Testimonial-Amazon-CSE%282%29.jpg> |
| `/assets/students/2023-Testimonial-Presidio-CSE.jpg` | 540x540 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2023-01/2023-Testimonial-Presidio-CSE.jpg> |
| `/assets/students/2023-Testimonial-Sterlite-IT.jpg` | 540x540 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2023-01/2023-Testimonial-Sterlite-IT.jpg> |
| `/assets/students/SIST-2022-38110044-CSE-Deloitte-Sujith-Kumar.jpg` | 4395x3100 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110044-CSE-Deloitte-Sujith%20Kumar.jpg> |
| `/assets/students/SIST-2022-38110094-CSE-CSG-Sai-Tejaswi.jpg` | 2366x1657 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110094-CSE-CSG-Sai%20Tejaswi.jpg> |
| `/assets/students/SIST-2022-38110185-CSE-Gurrala-Sairam-reddy-FRESHWORKS.jpg` | 473x355 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110185-CSE-Gurrala%20Sairam%20reddy-FRESHWORKS.jpg> |
| `/assets/students/SIST-2022-38110196-CSE-LocalStack-Harsh-Bardhan-Mishra.jpg` | 2366x2442 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110196-CSE-LocalStack-Harsh%20Bardhan%20Mishra.jpg> |
| `/assets/students/SIST-2022-38110301-CSE-Walmat-Manjunath.jpg` | 5860x5214 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110301-CSE-Walmat-Manjunath.jpg> |
| `/assets/students/SIST-2022-38110358-CSE-Nokia-Nayana.jpg` | 5750x3880 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110358-CSE-Nokia-Nayana.jpg> |
| `/assets/students/SIST-2022-38110366-CSE-Siemens-Tumula-Nikhil.jpg` | 3485x2423 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110366-CSE-Siemens-Tumula%20Nikhil.jpg> |
| `/assets/students/SIST-2022-38110407-CSE-SliconLabs-Piu.jpg` | 2381x3368 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110407-CSE-SliconLabs-Piu.jpg> |
| `/assets/students/SIST-2022-38110464-CSE-Cisco-Rohit-Varma.jpg` | 1620x1620 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110464-CSE-Cisco-Rohit%20Varma.jpg> |
| `/assets/students/SIST-2022-38110522-CSE-Verizon-Sadu-Shashank-Reddy.jpg` | 640x454 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110522-CSE-Verizon-Sadu%20Shashank%20Reddy.jpg> |
| `/assets/students/SIST-2022-38110549-CSE-Cisco-Sreenidhi.jpg` | 1620x1620 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110549-CSE-Cisco-Sreenidhi.jpg> |
| `/assets/students/SIST-2022-38110553-CSE-STL-Srija-Saha.jpg` | 5860x5280 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110553-CSE-STL-Srija%20Saha.jpg> |
| `/assets/students/SIST-2022-38110570-CSE-Sumana-Saha-DELOITTE.jpg` | 473x355 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110570-CSE-Sumana%20Saha-DELOITTE.jpg> |
| `/assets/students/SIST-2022-38110605-CSE-Ernst-Young-TUMU-RENU-SRI.jpg` | 400x400 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110605-CSE-Ernst%26Young-TUMU%20RENU%20SRI.jpg> |
| `/assets/students/SIST-2022-38110640-CSE-WellsFargo-VenkateshwarS.jpg` | 2366x1657 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38110640-CSE-WellsFargo-VenkateshwarS.jpg> |
| `/assets/students/SIST-2022-38120031-WELLS-FARGO-Immaculate-Maria-Fernando.jpg` | 3548x1867 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38120031-WELLS%20FARGO-Immaculate%20Maria%20Fernando.jpg> |
| `/assets/students/SIST-2022-38120057-Publicis-Sapient-Piyush-Sinha.jpg` | 400x400 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38120057-Publicis%20Sapient-Piyush%20Sinha.jpg> |
| `/assets/students/SIST-2022-38120059-HCL-Pradyotan-Raju.jpg` | 400x400 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38120059-HCL-Pradyotan%20Raju.jpg> |
| `/assets/students/SIST-2022-38120081-IT-Bank-of-America-Soundharya-S.jpg` | 1620x1620 | Student Testimonials marquee | <https://www.sathyabama.ac.in/sites/default/files/2022-06/SIST-2022-38120081-IT-Bank%20of%20America-Soundharya%20S.jpg> |

### research/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/research/funded_0.jpg` | 285x197 | Research tabs | <https://www.sathyabama.ac.in/sites/default/files/styles/research_tab_image_285_197/public/2020-01/funded_0.jpg?itok=rXCK4FG4> |
| `/assets/research/publication-Logo-final_0.jpg` | 285x197 | Research tabs | <https://www.sathyabama.ac.in/sites/default/files/styles/research_tab_image_285_197/public/2020-01/publication%20Logo%20final_0.jpg?itok=Vx53kMz2> |
| `/assets/research/patented_4.jpg` | 285x197 | Research tabs | <https://www.sathyabama.ac.in/sites/default/files/styles/research_tab_image_285_197/public/2020-01/patented_4.jpg?itok=Uq5eSx--> |

### facilities/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/facilities/sist-day-103935-2.jpg` | 5575x3764 | Sathyabama Centre for Advanced Studies (SCAS) | <https://www.sathyabama.ac.in/sites/default/files/inline-images/sist%20day%20103935-2.jpg> |
| `/assets/facilities/SIST-DAY12847.jpg` | 5824x4368 | Sathyabama Centre for Advanced Studies (SCAS) | <https://www.sathyabama.ac.in/sites/default/files/inline-images/SIST%20DAY12847.jpg> |
| `/assets/facilities/SIST-DAY12928.jpg` | 5824x4368 | Sathyabama Centre for Advanced Studies (SCAS) | <https://www.sathyabama.ac.in/sites/default/files/inline-images/SIST%20DAY12928.jpg> |
| `/assets/facilities/SIST-DAY12798.jpg` | 5824x4368 | Sathyabama Centre for Advanced Studies (SCAS) | <https://www.sathyabama.ac.in/sites/default/files/inline-images/SIST%20DAY12798.jpg> |
| `/assets/facilities/smartclassroom07.jpg` | 2400x1800 | Insights - Facilities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/smartclassroom07.jpg> |
| `/assets/facilities/Internet.png` | 701x539 | Insights - Facilities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Internet.png> |

### collaborations/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/collaborations/MoU_final_1.png` | 687x585 | Insights - Collaboration and MoUs | <https://www.sathyabama.ac.in/sites/default/files/inline-images/MoU_final_1.png> |
| `/assets/collaborations/4.MoU_photo_square_white.jpg` | 1008x663 | Insights - Collaboration and MoUs | <https://www.sathyabama.ac.in/sites/default/files/inline-images/4.MoU_photo_square_white.jpg> |
| `/assets/collaborations/4.jpeg` | 1065x600 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/4.jpeg> |
| `/assets/collaborations/6_1.png` | 1066x600 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/6_1.png> |
| `/assets/collaborations/csi-chapter3_1.jpg` | 627x465 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/csi%20chapter3_1.jpg> |
| `/assets/collaborations/csi_0.png` | 125x125 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/csi_0.png> |
| `/assets/collaborations/1200px-IEEE_logoa.svg_.png` | 300x98 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/1200px-IEEE_logoa.svg_.png> |
| `/assets/collaborations/iste-logo.jpg` | 225x225 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/iste%20logo.jpg> |
| `/assets/collaborations/IEE-TEJA2_0.jpg` | 723x505 | Professional Activities | <https://www.sathyabama.ac.in/sites/default/files/inline-images/IEE%20TEJA2_0.jpg> |
| `/assets/collaborations/103sel.jpg` | 800x600 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/103sel.jpg> |
| `/assets/collaborations/university-of-Texas-dallas-viswas-puli-full.jpg` | 960x453 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/university%20of%20Texas%20dallas%20viswas%20puli%20full.jpg> |
| `/assets/collaborations/asiapacific_sel.jpg` | 672x448 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/asiapacific_sel.jpg> |
| `/assets/collaborations/nus_Sel.jpg` | 481x640 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/nus_Sel.jpg> |
| `/assets/collaborations/IMG-20200804-WA0036.jpg` | 1280x720 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/IMG-20200804-WA0036.jpg> |
| `/assets/collaborations/summer-school-certification-ahamed-dahlan-cloud-computingaaa.jpg` | 800x533 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/summer%20school%20certification%20ahamed%20dahlan%20cloud%20computingaaa.jpg> |
| `/assets/collaborations/UoM.jpg` | 597x449 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/UoM.jpg> |
| `/assets/collaborations/gcmt.jpg` | 501x370 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/gcmt.jpg> |
| `/assets/collaborations/bANGLADESH_0.jpg` | 427x322 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/bANGLADESH_0.jpg> |
| `/assets/collaborations/LING.jpg` | 1498x1342 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/LING.jpg> |
| `/assets/collaborations/Jakir-HOssena.jpg` | 630x398 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Jakir%20HOssena.jpg> |
| `/assets/collaborations/selected_1.jpg` | 640x408 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/selected_1.jpg> |
| `/assets/collaborations/Prof-Wilson.jpg` | 798x460 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Prof%20Wilson.jpg> |
| `/assets/collaborations/selectedutdallas.jpg` | 672x504 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/selectedutdallas.jpg> |
| `/assets/collaborations/59sel.jpg` | 864x576 | Semester Abroad Programmes | <https://www.sathyabama.ac.in/sites/default/files/inline-images/59sel.jpg> |

### laboratories/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/laboratories/ResearchLab2.jpg` | 1440x960 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/ResearchLab2.jpg> |
| `/assets/laboratories/PROGRAMMING-LAB.jpg` | 664x443 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/PROGRAMMING%20LAB.jpg> |
| `/assets/laboratories/Virtual-Computing-Lab.jpg` | 679x453 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Virtual%20Computing%20Lab.jpg> |
| `/assets/laboratories/Data-Science-Lab.jpg` | 720x480 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Data%20Science%20Lab.jpg> |
| `/assets/laboratories/Cloud-Computing-Lab.jpg` | 691x417 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Cloud%20Computing%20Lab.jpg> |
| `/assets/laboratories/02.png` | 2472x1536 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/02.png> |
| `/assets/laboratories/01.png` | 2154x1482 | Laboratories | <https://www.sathyabama.ac.in/sites/default/files/inline-images/01.png> |

### events/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/events/3.CSE-Mobility---CSE-Specialization.jpeg` | 1003x667 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/3.CSE%20Mobility%20-%20CSE%20Specialization.jpeg> |
| `/assets/events/2.CSE_IV.jpg` | 1232x591 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/2.CSE_IV.jpg> |
| `/assets/events/1.Technosummit.JPG` | 1066x599 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/1.Technosummit.JPG> |
| `/assets/events/prime-minister-narendra-modi-with-Sathyabama-University-students-1-_0.jpg` | 750x429 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/prime-minister-narendra-modi-with-Sathyabama-University-students%20%281%29_0.jpg> |
| `/assets/events/MoU-1-_0.jpg` | 1009x691 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/MoU%20%281%29_0.jpg> |
| `/assets/events/CSE_Industrial_Visit-NIE-1-.jpeg` | 998x665 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/CSE_Industrial_Visit-NIE%20%281%29.jpeg> |
| `/assets/events/International-Collaboration.jpg` | 1009x601 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/International-Collaboration.jpg> |
| `/assets/events/International_conference.jpg` | 988x622 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/International_conference.jpg> |
| `/assets/events/StPauls_Annexure-1_Inauguration-1-.JPG` | 1012x577 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/StPauls_Annexure-1_Inauguration%20%281%29.JPG> |
| `/assets/events/Gomathi_Malaysia_1.jpg` | 1017x763 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Gomathi_Malaysia_1.jpg> |
| `/assets/events/SWE_Award.jpeg` | 602x401 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/SWE_Award.jpeg> |
| `/assets/events/inspire-26_0.jpeg` | 931x611 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/inspire-26_0.jpeg> |
| `/assets/events/International_seminar_1.jpeg` | 1024x528 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/International_seminar_1.jpeg> |
| `/assets/events/Leetcode_0.jpeg` | 1280x576 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Leetcode_0.jpeg> |
| `/assets/events/Explainable_AI_0.jpeg` | 896x672 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Explainable_AI_0.jpeg> |
| `/assets/events/1_0.jpeg` | 1000x750 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/1_0.jpeg> |
| `/assets/events/event-2.jpeg` | 1064x622 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/event-2.jpeg> |
| `/assets/events/event-3.jpeg` | 1002x605 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/event-3.jpeg> |
| `/assets/events/3_5.png` | 1000x750 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/3_5.png> |
| `/assets/events/7_2.jpg` | 1000x750 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/7_2.jpg> |
| `/assets/events/8_2.jpg` | 1000x750 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/8_2.jpg> |
| `/assets/events/inspire-26.jpeg` | 931x611 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/inspire-26.jpeg> |
| `/assets/events/International_seminar.jpeg` | 1280x660 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/International_seminar.jpeg> |
| `/assets/events/outreach_0.jpg` | 1411x793 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/outreach_0.jpg> |
| `/assets/events/Leetcode.jpeg` | 1600x719 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Leetcode.jpeg> |
| `/assets/events/Explainable_AI.jpeg` | 1280x960 | Events | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Explainable_AI.jpeg> |
| `/assets/events/FL1.png` | 864x576 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/FL1.png> |
| `/assets/events/IMG_0320a.jpg` | 864x576 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/IMG_0320a.jpg> |
| `/assets/events/DSC_0027a.jpg` | 804x534 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/DSC_0027a.jpg> |
| `/assets/events/guestalk27jan2020IMG6406aaa.jpg` | 864x576 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/guestalk27jan2020IMG6406aaa.jpg> |
| `/assets/events/workshop31_aug_2019IMG_0337aaa.jpg` | 864x576 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/workshop31_aug_2019IMG_0337aaa.jpg> |
| `/assets/events/guesttalk_aug30_2019IMG_0313aaa.jpg` | 864x576 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/guesttalk_aug30_2019IMG_0313aaa.jpg> |
| `/assets/events/Jayakumar-kapali.jpg` | 952x609 | Frontier Lecture Series | <https://www.sathyabama.ac.in/sites/default/files/inline-images/Jayakumar%20kapali.jpg> |

### academics/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/academics/cisco_0.jpg` | 1008x672 | Certification Courses | <https://www.sathyabama.ac.in/sites/default/files/inline-images/cisco_0.jpg> |
| `/assets/academics/RedHata.jpg` | 633x474 | Certification Courses | <https://www.sathyabama.ac.in/sites/default/files/inline-images/RedHata.jpg> |
| `/assets/academics/raspberrya.png` | 672x429 | Certification Courses | <https://www.sathyabama.ac.in/sites/default/files/inline-images/raspberrya.png> |
| `/assets/academics/avsvmware2.jpg` | 800x507 | Certification Courses | <https://www.sathyabama.ac.in/sites/default/files/inline-images/avsvmware2.jpg> |
| `/assets/academics/redhat-exam.png` | 803x340 | Certification Courses | <https://www.sathyabama.ac.in/sites/default/files/inline-images/redhat%20exam.png> |

### alumni/

| File | Dimensions | Section | Source URL |
|---|---|---|---|
| `/assets/alumni/bikram.jpg` | 189x200 | Distinguished Alumni | <https://www.sathyabama.ac.in/sites/default/files/styles/alumini_image_189_200_/public/2019-12/bikram.jpg?itok=8bz5rYAd> |
| `/assets/alumni/Balraj.jpg` | 189x200 | Distinguished Alumni | <https://www.sathyabama.ac.in/sites/default/files/styles/alumini_image_189_200_/public/2019-12/Balraj.jpg?itok=GTdrynTD> |
| `/assets/alumni/prsana.jpg` | 189x200 | Distinguished Alumni | <https://www.sathyabama.ac.in/sites/default/files/styles/alumini_image_189_200_/public/2019-12/prsana.jpg?itok=HhYmoaIf> |
| `/assets/alumni/Shakthivel.jpg` | 189x200 | Distinguished Alumni | <https://www.sathyabama.ac.in/sites/default/files/styles/alumini_image_189_200_/public/2019-12/Shakthivel.jpg?itok=9TxijurS> |
| `/assets/alumni/sangeetha2.jpg` | 189x200 | Distinguished Alumni | <https://www.sathyabama.ac.in/sites/default/files/styles/alumini_image_189_200_/public/2019-12/sangeetha2.jpg?itok=YGrRTItA> |
