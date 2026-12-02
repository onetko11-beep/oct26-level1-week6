# Day 26: test record

**Browser/version:**Chrome 

Version 158.0.8127.107 (Official Build) (64-bit)

**Date:** 12/2/2026

**Page/path tested:** [127.0.0.1:5500/level1-oct2026-week6/daily-exercises/day-26/index.html](http://127.0.0.1:5500/level1-oct2026-week6/daily-exercises/day-26/index.html)

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result                                                     | Actual observation                                                                                 | Result / repair / retest |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ |
| Initial page: visible input label and instructions; no unexpected error.               | Pass                                                                                               | N/A                      |
| Submit empty input: helpful feedback, no page reload.                                  | Pass                                                                                               | N/A                      |
| Submit only spaces: helpful feedback, no page reload.                                  | Pass. gives message "Please enter name"                                                            | N/A                      |
| Submit `Sky`: greeting uses `Sky` without surrounding spaces.                      | Pass. Entered sky and "    sky   " and the whitespace was removed leaving sky                  | N/A                      |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation.                   | Pass. Literal text appears. Tested using console.log as well.                                      | N/A                      |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable.    | Pass. Both tab and enter behave properly.                                                          | N/A                      |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | Pass. The site changes to fit the screen.                                                          | N/A                      |
| Console through load/submissions: no unexpected JavaScript errors.                     | Pass. No errors reported in the console when I refreshed the page and entered names and hit Enter. | N/A                      |

## One finding

I did change the .js in the name field a little bit.  I added the line `input.value = ''`to make the field empty after the user successfully registers to play golf in the cold. I found it amazing how much information you can gather from the console. I definitely need to spend more time with this. I used Google a lot and I don't think I could code this without help.
