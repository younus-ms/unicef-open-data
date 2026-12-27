/* ============================================================================
   Part 2: plain explanations — every screen, chart, table and control
   ========================================================================== */
var EX = {
 "screen:overview": {
  what: ["الصفحة دي بتعرض آخر رقم نشرته يونيسف لكل مؤشر من الـ26، لمصر، في كروت واضحة، وتحتها جدول يقول كل مؤشر بيغطي أي سنين وكام سنة ناقصة.",
         "This screen shows the latest number UNICEF published for each of the 26 indicators for Egypt, in clear cards, followed by a table that says which years each indicator covers and how many years are missing."],
  ana: ["زي لوحة متابعة في حضانة: كل خانة ليها اسم ووحدة قياس، وتحت كل خانة ورقة مكتوب فيها مين أصدر الرقم وامتى. مش رقم واحد مبهم في نص الصفحة.",
        "Like a nursery noticeboard: every panel has a name and a unit, and under each one a label saying who issued the figure and when. Not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من مستودع بيانات يونيسف، ومكتوب تحت كل كارت كود المؤشر والسنة والناشر. تاريخ سحب اللقطة وروابط الملفات الخام في صفحة المصادر والمنهج.",
          "Every number comes from the UNICEF Data Warehouse, and each card names the indicator code, the year and the publisher. The snapshot date and the raw file links are on the sources-and-method screen."],
  why: ["عشان تاخد صورة سريعة عن أطفال مصر في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من صفحة المصادر.",
        "So you get a quick picture of Egypt's children in half a minute, while still being able to check any number yourself on the sources screen."]
 },
 "screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، لأي مجموعة من الست دول تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
         "This screen shows the indicator you pick year by year, for any set of the six countries you choose. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من مستودع بيانات يونيسف مباشرة بلا أي تعديل. لو يونيسف مش ناشرة رقم لسنة معينة، الخلية تبقى «—» والخط يقف عند السنة دي ويكمل بعدها.",
          "Straight from the UNICEF Data Warehouse with no adjustment. If UNICEF published no number for a year, the cell shows a dash and the line stops there and resumes after the gap."],
  why: ["الاتجاه أهم من رقم سنة واحدة. الرسم بيوريك هل المؤشر بيتحسن بسرعة ولا ببطء، والجدول بيديك الرقم اللي تنقله أو تحسب بيه.",
        "The trend matters more than a single year. The chart shows whether things are improving quickly or slowly, and the table gives you the number to quote or compute with."]
 },
 "screen:compare": {
  what: ["نفس المؤشر في الست دول جانب بعض، بآخر سنة متاحة لكل دولة. الرسم أفقي عشان الأسماء تتقرأ، والجدول تحته فيه الرقم وسنته وعدد السنوات المتاحة.",
         "The same indicator for all six countries side by side, using each country's latest available year. The chart is horizontal so the names are readable; the table below gives the value, its year, and how many years are available."],
  ana: ["زي ما تحط ست عربيات على ميزان واحد، كل واحدة بآخر قراءة عندها، وتكتب جنب كل قراءة تاريخ القياس.",
        "Like putting six cars on one scale, each with its most recent reading, and writing the date of each reading next to it."],
  where: ["من يونيسف، مؤشر واحد لكل الدول. سنة كل دولة مكتوبة جنب رقمها لأن السنوات مش واحدة دايمًا، وبعض المؤشرات مش متاحة لكل الست دول أصلاً.",
          "From UNICEF, one indicator for all countries. Each country's year sits next to its number because the years differ, and some indicators are not available for all six countries at all."],
  why: ["المقارنة بتقول لك إذا كان رقم مصر قريب من جيرانها ولا مختلف، وإذا كان فيه مجال للتحسين في نفس المنطقة.",
        "The comparison says whether Egypt's number is close to its neighbours or different, and whether there is room to improve within the same region."]
 },
 "screen:simulate": {
  what: ["الصفحة دي بتحسب إسقاط حسابي: بتاخد آخر رقم مقاس، وتضرب فيه معدل تغيير تختاره أنت، وتطلع الأرقام لحد سنة تختارها. وتحسب بالعكس: إيه المعدل المطلوب للوصول لهدف.",
         "This screen does arithmetic projection: it takes the latest measured value, applies a rate of change you choose, and produces values up to a year you pick. It also runs backwards: what rate reaches a target."],
  ana: ["زي ما تحسب مبلغ في البنك بفائدة ثابتة: مش تنبؤ بالاقتصاد، ده حساب بمعادلة واضحة. لو الفايدة اتغيرت، الرقم يتغير.",
        "Like computing a bank balance at a fixed interest rate: not a forecast of the economy, but arithmetic with a visible formula. If the rate changes, the number changes."],
  where: ["نقطة البداية رقم منشور من يونيسف. كل الأرقام اللي بعدها محسوبة جوه البرنامج ومعلمة «إسقاط»، ومفيش رقم إسقاط منسوب ليونيسف.",
          "The starting point is a UNICEF published number. Every later number is computed inside this app and labelled “projection”; no projected number is attributed to UNICEF."],
  why: ["لأن السؤال «لو استمر نفس المعدل، هنكون فين؟» سؤال مفيد للتخطيط، بشرط إنك تشوف المعادلة والافتراض مع الرقم.",
        "Because “if the same rate continues, where will we be?” is a useful planning question, provided you see the formula and the assumption next to the number."]
 },
 "screen:analyses": {
  what: ["الصفحة دي فيها التحليلات المرقّمة. كل تحليل بياخد أرقام من اللقطة المخزّنة، بيحسب منها أرقام جديدة، بيعرض المعادلة والافتراض، وبيخلص بجملة واحدة مفهومة.",
         "This screen holds the numbered analyses. Each one takes numbers from the stored snapshot, computes new figures from them, shows the formula and the assumption, and ends with one plain conclusion."],
  ana: ["زي ما تحلل ميزانية بيت: الأرقام من الفواتير، لكن النسبة والتغير والفرق بين بند وبند حساب تعمله أنت. التحليل مش مصدر بيانات جديد.",
        "Like analysing a household budget: the numbers come from the bills, but the share, the change and the gap between two lines are your arithmetic. An analysis is not a new data source."],
  where: ["من نفس اللقطة المخزّنة اللي بتغذي باقي الشاشات، فمستحيل تحليل يختلف مع كارت في صفحة تانية.",
          "From the same stored snapshot that feeds the other screens, so an analysis cannot disagree with a card on another screen."],
  why: ["عشان الأرقام لوحدها مش بتقول حاجة. التحليل بيحوّل الرقم لمعنى: اتحسن قد إيه، مين متأخر، وإيه اللي البيانات مش قادرة تجاوبه.",
        "Because numbers alone say little. An analysis turns a figure into meaning: how much it improved, who is behind, and what the data cannot answer."]
 },
 "screen:sources": {
  what: ["الصفحة دي بتقول مين نشر البيانات، بأي ترخيص، إزاي اتسحبت، إيه الأبعاد اللي اتفلترت، وإيه حدود البيانات.",
         "This screen says who published the data, under which licence, how it was downloaded, which dimensions were filtered, and what the data's limits are."],
  ana: ["زي ما تشتري جهاز وتقرا ورقة الضمان والمواصفات قبل ما تستخدمه: نفس الفكرة، لكن للبيانات.",
        "Like reading the warranty and the spec sheet before using an appliance: same idea, but for data."],
  where: ["كل التفاصيل من مستودع بيانات يونيسف نفسه: أسماء المؤشرات الرسمية، الوحدة، المصدر، وملفات CSV الخام اللي اتسحبت.",
          "All details come from the UNICEF Data Warehouse itself: the official indicator names, the unit, the source, and the raw CSV files that were downloaded."],
  why: ["لأن أي رقم من غير مصدر وترخيص مش قابل للاستخدام في شغل جدّي، ولأنك لازم تعرف إذا كان مسموح تستخدمه تجارياً ولا لأ.",
        "Because a number without a source and a licence cannot be used in serious work, and because you need to know whether commercial use is allowed."]
 },
 "chart:overview-u5": {
  what: ["الرسم بيوضح وفيات الأطفال دون الخامسة في مصر لكل سنة منشورة، من 1990 لآخر سنة.",
         "The chart shows under-five mortality in Egypt for every published year, from 1990 to the latest year."],
  ana: ["زي ما ترسم درجة حرارة طفل كل يوم: كل نقطة قراءة، والخط بينهم بيساعدك تشوف الاتجاه العام.",
        "Like plotting a child's temperature every day: each dot is a reading, and the line between them helps you see the overall direction."],
  where: ["مؤشر CME_MRY0T4 من يونيسف، تقدير فريق الأمم المتحدة المشترك (UN IGME). النقط هي السنوات المنشورة فقط.",
          "Indicator CME_MRY0T4 from UNICEF, a UN IGME estimate. The dots are published years only."],
  why: ["وفيات الأطفال هي أهم مؤشر على حالة الطفولة: بتحسب نتيجة الصحة والتغذية والمياه والتحصين في رقم واحد.",
        "Child mortality is the single strongest summary of how children are doing: it pulls health, nutrition, water and immunisation into one number."]
 },
 "chart:series": {
  what: ["رسم خطي للمؤشر اللي اخترته، لكل دولة اخترتها، سنة بسنة.",
         "A line chart of the indicator you picked, for each country you picked, year by year."],
  ana: ["زي خرطوم مية لكل دولة: كل خط مساره لوحده، والمقارنة بينهم بتبان من الشكل.",
        "Like one water hose per country: each line has its own path, and the comparison shows in the shape."],
  where: ["من اللقطة المخزّنة. الخط بيقف عند أي سنة ناقصة ويكمل بعدها، والنقط هي السنوات اللي فيها رقم فعلاً.",
          "From the stored snapshot. The line stops at a missing year and resumes after it, and the dots are the years that actually carry a number."],
  why: ["عشان تشوف هل الفرق بين مصر وجيرانها بيكبر ولا بيصغر مع الوقت، مش بس في سنة واحدة.",
        "So you can see whether the gap between Egypt and its neighbours is growing or shrinking over time, not only in one year."]
 },
 "chart:compare": {
  what: ["أعمدة أفقية تقارن الدول بآخر رقم متاح لكل دولة.",
         "Horizontal bars comparing the countries at each one's latest available number."],
  ana: ["زي ما تصطف أطوال الأطفال على حيطة واحدة: كل طفل بآخر قياس ليه، والتاريخ مكتوب جنبه.",
        "Like lining children up against one wall: each child with their latest measurement, and the date written beside it."],
  where: ["من اللقطة المخزّنة، والأعمدة كلها بتبدأ من صفر عشان الفرق مايبانش أكبر من حقيقته.",
          "From the stored snapshot; all bars start at zero so a gap cannot look bigger than it is."],
  why: ["عشان تعرف موقع مصر بسرعة، وتشوف إذا كان فيه دولة في نفس المنطقة وصلت لرقم أحسن.",
        "To see where Egypt stands quickly, and whether a country in the same region has reached a better number."]
 },
 "chart:sim": {
  what: ["الخط المتصل بيانات مقاسة، والخط المتقطع حساب من المعدل اللي في الخانة.",
         "The solid line is measured data; the dashed line is arithmetic from the rate in the box."],
  ana: ["زي ما تمد خط بالقلم على ورق رسم بياني: الامتداد منك، مش من الجهاز اللي رسم النقط.",
        "Like extending a line with a pencil on graph paper: the extension is yours, not the instrument's that drew the dots."],
  where: ["الجزء المقاس من يونيسف، والجزء المتقطع محسوب جوه البرنامج من المعادلة المعروضة.",
          "The measured part is UNICEF's; the dashed part is computed inside this app from the displayed formula."],
  why: ["عشان تفرّق بسرعة بين رقم حقيقي ورقم حسبه البرنامج، وما تنسبش إسقاط لمصدر مش قاله.",
        "So you can tell at a glance a real number from one the app computed, and never attribute a projection to a source that did not make it."]
 },
 "table:coverage": {
  what: ["جدول بيقول كل مؤشر بيبدأ من أي سنة، بينتهي في أي سنة، وكام سنة بينهم فاضية.",
         "A table saying which year each indicator starts, which it ends, and how many years in between are empty."],
  ana: ["زي فهرس كتاب: بيقول لك أي صفحة فيها كلام وأي صفحة فاضية، قبل ما تقرا.",
        "Like a book's index: it tells you which pages have content and which are blank before you read."],
  where: ["محسوب من اللقطة المخزّنة نفسها، مش مكتوب بالإيد.",
          "Computed from the stored snapshot itself, not typed by hand."],
  why: ["عشان تعرف قبل ما تقارن: مؤشرين مالهمش نفس السنوات، ومقارنة رقم من 2024 برقم من 2019 مش مقارنة عادلة.",
        "So you know before comparing: two indicators do not share the same years, and a 2024 figure against a 2019 figure is not a fair comparison."]
 },
 "table:series": {
  what: ["نفس أرقام الرسم في جدول، سنة في صف، ودولة في عمود.",
         "The same numbers as the chart in a table: one year per row, one country per column."],
  ana: ["زي ما تحول رسم بياني لجدول في تقرير: نفس المعلومة، لكن بصيغة تنقلها أو تحسب عليها.",
        "Like turning a chart into a table for a report: same information, in a form you can quote or compute with."],
  where: ["من اللقطة المخزّنة، والخلية الفاضية معناها إن يونيسف مش ناشرة رقم للسنة دي.",
          "From the stored snapshot; an empty cell means UNICEF published no number for that year."],
  why: ["لأن الجدول هو اللي تنقل منه رقم محدد، والرسم هو اللي تفهم منه الشكل.",
        "Because the table is where you take a specific number from, and the chart is where you understand the shape."]
 },
 "table:compare": {
  what: ["جدول المقارنة: الرقم، سنته، عدد السنوات المتاحة، والفرق عن الأعلى والأقل.",
         "The comparison table: the value, its year, the years available, and the gap to the highest and the lowest."],
  ana: ["زي ترتيب في مسابقة مع تاريخ كل نتيجة: الترتيب مفيد، لكن لازم تعرف كل نتيجة اتسجلت امتى.",
        "Like a competition ranking with the date of each result: the ranking is useful, but you need to know when each result was recorded."],
  where: ["الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة موحدة.",
          "The gaps are computed from the values shown in this table, not from one common year."],
  why: ["عشان الفرق يبقى واضح بالرقم مش بالإحساس، وتشوف إذا كان الفرق كبير ولا فرق بسيط.",
        "So the gap is clear as a number rather than an impression, and you can see whether it is large or small."]
 },
 "ctl:indicator": {
  what: ["القائمة دي بتختار المؤشر اللي تشوفه. كل مؤشر له وحدة قياس مختلفة، فمقارنة رقمين من مؤشرين مختلفين مش معناها حاجة.",
         "This list picks the indicator you are looking at. Each indicator has its own unit, so comparing two numbers from two different indicators means nothing."],
  ana: ["زي ما تختار وحدة القياس في تطبيق: متر ولا كيلو. الرقم لوحده من غير وحدة مش معلومة.",
        "Like choosing the unit in an app: metres or kilos. A number without its unit is not information."],
  where: ["أسماء المؤشرات الرسمية من يونيسف، والترجمة العربية من هذا البرنامج.",
          "The official indicator names are UNICEF's; the Arabic names are this app's translation."],
  why: ["عشان تختار المؤشر اللي بيجاوب سؤالك، مش المؤشر اللي اسمه أقرب لحاجة سمعتها.",
        "So you pick the indicator that answers your question, not the one whose name sounds closest to something you heard."]
 },
 "ctl:countries": {
  what: ["الأزرار دي بتضيف أو تشيل دولة من الرسم. مصر ثابتة عشان مايبقاش فيه رسم من غير مصر.",
         "These buttons add or remove a country from the chart. Egypt stays on, so there is never a chart without Egypt."],
  ana: ["زي ما تختار مين يدخل الصورة الجماعية: كل ما تضيف حد، الصورة تتغير.",
        "Like choosing who is in the group photo: each addition changes the picture."],
  where: ["الدول الست هي نفسها في كل الشاشات والتحليلات: مصر، السعودية، المغرب، الأردن، تركيا، جنوب أفريقيا.",
          "The six countries are the same across every screen and analysis: Egypt, Saudi Arabia, Morocco, Jordan, Türkiye, South Africa."],
  why: ["عشان المقارنة تبقى ثابتة بين الصفحات، وما تختارش دول مختلفة في كل مرة وتطلع نتيجة مختلفة.",
        "So the comparison stays consistent across screens, instead of picking different countries each time and getting a different answer."]
 },
 "ctl:export": {
  what: ["زر التحميل بينزل البيانات اللي في الشاشة كملف CSV يفتح في Excel.",
         "The download button saves the data on the screen as a CSV file that opens in Excel."],
  ana: ["زي ما تصور صفحة من كتاب: نفس المحتوى، بس على ورقة تقدر تشيلها معاك.",
        "Like photographing a page of a book: same content, but on a sheet you can carry with you."],
  where: ["من اللقطة المخزّنة. الملف بترميز UTF-8 مع علامة BOM عشان العربي يفتح صح في Excel.",
          "From the stored snapshot. The file is UTF-8 with a BOM so Arabic opens correctly in Excel."],
  why: ["عشان تقدر تعيد الحساب بنفسك، أو تحط الأرقام في تقرير، من غير ما تنسخ رقم رقم بالإيد.",
        "So you can redo the arithmetic yourself, or put the numbers in a report, without copying them one by one."]
 },
 "method:source": {
  what: ["بيقول مصدر كل رقم بالاسم والكود، والواجهة البرمجية اللي اتسحب منها، وتاريخ السحب.",
         "It states each number's source by name and code, the API it was downloaded from, and the download date."],
  ana: ["زي ما تكتب مرجع في آخر بحث: من غير مرجع، الكلام رأي.",
        "Like writing references at the end of a paper: without a reference, a claim is just an opinion."],
  where: ["من مستودع بيانات يونيسف عبر واجهة SDMX، والملفات الخام محفوظة ومعاها بصمة SHA-256 لكل ملف.",
          "From the UNICEF Data Warehouse through its SDMX API, with the raw files kept and a SHA-256 fingerprint for each."],
  why: ["عشان أي حد يقدر يعيد نفس السحب ويطلع نفس الأرقام، ويشوف إذا كان فيه تحديث بعد تاريخ اللقطة.",
        "So anyone can repeat the same download and get the same numbers, and see whether there has been an update since the snapshot."]
 },
 "method:limits": {
  what: ["قائمة بالحدود: أرقام نماذج مش عدّ، مسوح بتغطي سنوات قليلة، وأبعاد مختلفة لمؤشرات مختلفة.",
         "A list of limits: modelled numbers rather than counts, surveys covering few years, and different dimensions for different indicators."],
  ana: ["زي ما تقرا تاريخ مكتوب من ذاكرة شخص: غالباً صح، لكنه مش سجل رسمي لكل يوم.",
        "Like reading history written from someone's memory: often right, but not an official record of every day."],
  where: ["من توثيق يونيسف نفسه لكل مؤشر، ومن شكل البيانات اللي اتسحبت.",
          "From UNICEF's own documentation for each indicator and from the shape of the data that was downloaded."],
  why: ["عشان ما تبنيش قرار كبير على رقم تقديري وتفتكره عدّ دقيق.",
        "So you do not build a big decision on an estimate while treating it as an exact count."]
 },
 "method:formula": {
  what: ["المعادلة اللي بيستخدمها البرنامج في الإسقاط، مكتوبة بالحرف مع الأرقام.",
         "The formula the app uses for the projection, written out with the numbers."],
  ana: ["زي وصفة: المقادير والخطوات مكتوبة، فتقدر تعيدها وتطلع نفس النتيجة.",
        "Like a recipe: ingredients and steps written down, so you can repeat it and get the same result."],
  where: ["المعادلة جزء من هذا البرنامج، ومش من يونيسف. الرقم المقاس هو الوحيد المنسوب ليونيسف.",
          "The formula belongs to this app, not UNICEF. Only the measured value is attributed to UNICEF."],
  why: ["عشان تقدر تشك في الحساب وتتحقق منه، بدل ما تاخده ثقة.",
        "So you can doubt the arithmetic and check it, instead of taking it on trust."]
 }
};
