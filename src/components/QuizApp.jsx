import React, { useState } from "react";
import Confetti from "react-confetti";

// A single-file React app. All components and logic are here.

const questions = [
  {
    question: "1. ውስጣዊ ፍላጎት ፍቅርን ጥላቻን መግለፅን ያመላክታል",
    options: ["ሀ/ ሀይል ስሜት", "ለ/ የስሜት ባህሪ", "ሐ/ የመገንዘብ ባህሪ", "መ/ መልሰ የለም"],
    answer: "ለ/ የስሜት ባህሪ",
  },
  {
    question: "2. ቆመው የነበሩ ተሸከርካራዎች ለመሄድ ዝግጅት የሚያደርጉት",
    options: ["ሀ/ ቀይ", "ለ/ ቀይ እና ቢጫ", "ሐ/ ቀይ እና አረን ዴ", "መ/ አረንጋዴ"],
    answer: "ለ/ ቀይ እና ቢጫ",
  },
  {
    question: "3. ከፍለፊት ካለ ተሸከሪካሪ ጋር አደጋ እንዳይፈጠር ማስተዋል ያለብን",
    options: ["ሀ/ የአከባቢ አየር ሁኔታ", "ሐ/ ፍጥነታችው", "ለ/ የትራፊክ ብዛት", "መ/ ሁሉም"],
    answer: "መ/ ሁሉም",
  },
  {
    question: "4. የተሽከርካሪ ማስተላለፊያ መብራት የአበራር ቅደመ ተከተልን በትክክል የሚገልጸው የቱ ነዉ ?",
    options: [
      "ሀ.ቀይ፣ቢጫ፣አረንጓዴ",
      "ለ ቀይ፣ ቢጫ፣አረንጓዴ፣ቢጫ",
      "ሐ.ቀይ፣ቀይናቢጫ፣አረንጓዴ ፣ቢጫ",
      "መ.ቢጫ፣ ቀይ፣አረንጓዴ ፣ቀይና ቢጫ",
    ],
    answer: "ሐ.ቀይ፣ቀይናቢጫ፣አረንጓዴ ፣ቢጫ",
  },
  {
    question: "5. ተሸከርካሪ ከቆመበት ቦታ ስናስነሳ የምናበራው የቀኝ ፍሬቻ ነው፡፡",
    options: ["ሀ/ እውነት", "ለ/ ሀሰት"],
    answer: "ሀ/ እውነት",
  },
  {
    question: "6. ውጤታማ የመግባባት ክህሎት የሚባለው የትኛው ነው",
    options: ["ሀ/ መንፈግ", "ሐ/ መነቃቃት", "ለ/ መቻቻል", "መ/ ሁሉም"],
    answer: "መ/ ሁሉም",
  },
  {
    question: "7. የኤሌትሪክ ሃይል ወደ መካኒካል ሃይል በመለወጠ ሞተርን የሚያሰነሳ ክፍል",
    options: ["ሀ/ ሬጉሌተር", "ሐ/ ሰታርተር ሞተር", "ለ/ ሞተር", "መ/ ጀኔሬተር (ዲናሞ)"],
    answer: "ሐ/ ሰታርተር ሞተር",
  },
  {
    question: "8. ዘይት በሞተር ወሰጥ መዘዋሩን እና አለመዘዋወሩን የሚጠቀመን ዲፕሰቲክ ይባላል",
    options: ["ሀ/ እውነት", "ለ/ ሐሰት"],
    answer: "ለ/ ሐሰት",
  },
  {
    question: "9. ተሸከርካሪው ከተሰራበት ግዜ ጀምሮ ምን ያህል ኪ/ሜ እንዲተጋዝ የሚመዘገብ መ፣ሳሪያ",
    options: ["ሀ/ ትሪፕ አዶ ሜተር", "ሐ/ ሰፒዶ ሜር", "ለ/ አዶ ሜትር", "መ/ ሁሉም"],
    answer: "ለ/ አዶ ሜትር",
  },
  {
    question: "10. ከሚከተሉት ውሰጥ የትዕይንት መቆጣጠርያ መሳሪያዎች ወስጥ የማይመደባው",
    options: ["ሀ/ ሰፓኪዮ", "ለ/ የጭጋግ ማቅለጫ", "ሐ/ የ ሰሌዳ መብራት", "መ/ መልስ የለም"],
    answer: "መ/ መልስ የለም",
  },
  {
    question: "11. በ12ሜ ክልል ውስጥ ተሸከርካሪ ማቆም የተከለከለባችው ቦታዎች",
    options: [
      "ሀ/ በእግረኛ ማቀረጫ በተሰመረባት",
      "ሐ/በመጀመሪያ ህክምና እርዳታ መስጫ",
      "ለ/ በነዳጅ ማዳያ መግቢያ በር",
      "መ/ ሁሉም መልስ ናቸው",
    ],
    answer: "መ/ ሁሉም መልስ ናቸው",
  },
  {
    question: "12. በማሸከርከር ላይ ተፅኖ የሚያደርጉ የተፈጥሮ ህጎች ወሰጥ የማይካተተው",
    options: ["ሀ/ ኢነርሸያ", "ሐ/ የመሬት ሰበት", "ለ/ ሞመንተም", "መ/ መልስ የለም"],
    answer: "መ/ መልስ የለም",
  },
  {
    question:
      "13. ከፈሳሸ ነገሮች ማለትም ቤንዚን ናፍጣ ወዘተ ከመሰሰሉት የሚነሳ እሳት በየትኛው የእሳት ክፍል ውስጥ ይመዳባል",
    options: ["ሀ/ የሀ ክፍል", "ለ/ የሐ ክፍል", "ሐ / የለ ክፍል", "መ / የመ ክፍል"],
    answer: "ለ/ የሐ ክፍል",
  },
  {
    question: "14. የቀኝ ፍሬቻ ተግባር ያልሆነው የትኛው ነው ፡፡",
    options: ["ሀ/ ለማቆም", "ለ / ለመቅደም", "ሐ / ለማስቀደም", "መ/ ከግራ ወደ ቀኝ ለመታጠፍ"],
    answer: "ሀ/ ለማቆም",
  },
  {
    question: "15. ማንኛውም አሽከርካሪ ሲቆም ከመንገዱ ጠርዝ ርቆ መቆም ያለበት",
    options: ["ሀ / 50 ሳ.ሜ", "ለ / 40 ሜ", "ሐ / 40 ሳ.ሜ", "መ / መራቅ የለበትም"],
    answer: "ሐ / 40 ሳ.ሜ",
  },
  {
    question:
      "16. ባትሪ ሙሉ የኤሌትሪክ ሃይል እንዲያመንጭ በውስጡ ማማላት ያለበት የባትሪ ውሃ እና የአስድ መጠን በ ቅደም ተከተል",
    options: ["ሀ/ 35 % እና 65%", "ሐ/ 25%እና 70%", "ለ/ 65 % እና 35%", "መ/ መልሰ የለም"],
    answer: "ለ/ 65 % እና 35%",
  },
  {
    question: "17. ሞተር ለማቀዝቀዝ የሚያስፈልገ ውን የውሃ መጠን የሚይዝልን አካል",
    options: ["ሀ/ ከርቡሬተር", "ለ/ ቴርሞስታት", "ሐ/ራድያተር", "መ/ መልስ የለም"],
    answer: "ሐ/ራድያተር",
  },
  {
    question: "18. መቅደም የሚከተለከልበት ስፍራ የቱ ነው",
    options: [
      "ሀ/ በጠባብ ድልድይ",
      "ለ/ በመታጠፍያ ወይም ከርቨ መንገድ ላይ",
      "ሐ/ ለመሰቀለኛ መንገድ በ30 ሜትር ውስጥ",
      "መ/ ሁሉም መልሰ ናቸው",
    ],
    answer: "መ/ ሁሉም መልሰ ናቸው",
  },
  {
    question: "19. በተሸከርካሪ ላይ ከባድ ማርሸ የሚባሉት",
    options: [
      "ሀ/ ሶስተኛ እና አራተኛ ማርሽ",
      "ሐ/ የኃላ ማርሸ",
      "ለ/ አንደኛ እና ሁለተኛ",
      "መ/ ለእና ሐ መልሰ ናቸው",
    ],
    answer: "ለ/ አንደኛ እና ሁለተኛ",
  },
  {
    question: "20. _______ፒስተን ወደ ላይ እና ወደ ታች የሚንቀሳቀስበትና ሀይል የሚፈጠርበት ክፍል ነው?",
    options: ["ሀ.ሲሊንደር", "ለ. ክራንክሻፍት", "ሐ. ቤላ", "መ.አልብሮካም"],
    answer: "ሀ.ሲሊንደር",
  },
  {
    question: "21. ኬሚካል ኢነርጂን ወደ ኤሌክትሪካል ኢነርጂ _____ይቀይራል",
    options: ["ሀ/ ሬጉሌተር", "ሐ/ ሰታርተር ሞተር", "ለ/ ሞተር", "መ/ ጀኔሬተር (ዲናሞ)"],
    answer: "መ/ ጀኔሬተር (ዲናሞ)",
  },
  {
    question:
      "22. ተሸከርካሪ በብልሽት ሲቆም ከተሽከርካሪው ከ ፊት እና ከኃላ አንጸባራቂ ምልክት መቀመጥ ያለበት ርቀት",
    options: ["ሀ/100 ሜትር", "ለ/ 30 ሜትር", "ሐ / 50 ሜትር", "መ / 25 ሜትር"],
    answer: "ለ/ 30 ሜትር",
  },
  {
    question:
      "23. በቅርጻቸውም ሆነ በቀለም ቅባቸው የተለያዩ በመልክት ተመሳሳይ ሆነው በመገናኛ መንገዶችን አደባባይ እንዲሁምበመስቀለኛ መንገዶቸ ላይ ተተክለውአገልግሎት የሚሰጡት",
    options: [
      "ሀ/ አገልግሎት ሰጪ",
      "ለ/ ቅድሚያ የሚያሰጡ",
      "ሐ/ አቅጣጫ ጠቆሚ",
      "መ/ ሀ እና ሐ መልስ ናቸው",
    ],
    answer: "መ/ ሀ እና ሐ መልስ ናቸው",
  },
  {
    question: "24. እስፕሪንጎች የሚያደርጉትን አላስፈላጊ እንቅስቃሴ ወይም የማስፈንጠር ባህሪን የሚቆጣጠረው ክፍል",
    options: ["ሀ /ኮይል እስፕሪንግ", "ሐ / ባሌስታራ", "ለ / አሞርዝራተር", "መ / ኤይርባግ"],
    answer: "ለ / አሞርዝራተር",
  },
  {
    question: "25. ከሚከተሉት ውስጥ የተሽከርካሪ ተሸካሚ ክፍሎች ተግባር ያልሆነ የቱ ነው",
    options: [
      "ሀ / በተሽከርካሪ አካል ላይ የሚሳርፈው ጭነት ያሸከማሉ",
      "ለ/ በወጣ ገባ መንገድ ላይ እንቅስቃሴን ያከብዳሉ",
      "ሐ / የተሽርካሪን መሰረት ከጎማ ጋር ያገናኛሉ",
      "መ / ሁሉም መልስ ነው",
    ],
    answer: "ለ/ በወጣ ገባ መንገድ ላይ እንቅስቃሴን ያከብዳሉ",
  },
  {
    question: "26. ተሸከርካሪ በድንገት ለማቆም እና ፍጥነት ለመቀነስ የሚያግዘን የፍሬን አይነት",
    options: ["ሀ/ የእግር ፍሬን", "ለ / የእጅ ፍሬን", "ሐ/ ሀእና ለ መልስ ነው", "መ/ መልስ የለም"],
    answer: "ሀ/ የእግር ፍሬን",
  },
  {
    question:
      "27. ከዋናው ጊርቦክስ አጠገብ በመገጠም ከዋናው ጊርቦክስ ሃይል ላልተላለፈበት ጉልብት በማውጣት እና በማስተላለፍ ተሸከርካሪ ከተያዘበት ጭቃ ወይም ሊንሸራተት ከሚችልበት ነገር እንዲወጣ የሚረዳ",
    options: ["ሀ/ አውቶማቲክ ጊርቦክስ", "ለ /ሮዴታ", "ሐ /ማንዋል ጊርቦክስ", "መ / መልስ የለም"],
    answer: "መ / መልስ የለም",
  },
  {
    question: "28. ከሚከተሉት ውሰጥ የፍሪሲዮን ጥቅም የሆነው የቱ ነው",
    options: [
      "ሀ / ኃይል ወደ ሞተር ያስተላልፋል",
      "ሐ/ ኃይል ወደ ካምቢዮን እንዲsረጥ ያደረጋል",
      "ለ / ኃይል ወደ ካምቢዮን ያስተላልፋል",
      "መ/ ለ እና ሐ መልስ ናቸው",
    ],
    answer: "መ/ ለ እና ሐ መልስ ናቸው",
  },
  {
    question:
      "29. ክብደታቸው ከ3500 ኪግ በታች የሆኑ ተሸከረካሪዎች በከተማ ክልል ውስጥ የተፈቀደ የፍጥነት ወሰን",
    options: ["ሀ/ 60ኪሜ", "ለ/ 100ኪ/ሜ", "ሐ/ 80 ኪ ሜ", "መ/ 70 ኪሜ"],
    answer: "ሀ/ 60ኪሜ",
  },
  {
    question: "30. ሰለ ባትሪ ትክክል ያልሆነው የትኛው ነው ፡፡",
    options: [
      "ሀ/ የባትሪ ፓዘቲቨ ጫፍ ከተሸከርካሪ አካል ጋር ይያዛል",
      "ለ/ የባትሪ ኔጋቲቭ ጫፍ በመጠኑ ቀጭን ነው",
      "ሐ/ የባትሪ ፖዘቲቭ ጫፍ በመጠኑ ወፍራም ነው",
      "መ/ ለ አና ሐ መልስ ነው",
    ],
    answer: "ሀ/ የባትሪ ፓዘቲቨ ጫፍ ከተሸከርካሪ አካል ጋር ይያዛል",
  },
  {
    question: "31. ያልተቆራረጠ /ድፍን /የመንገድ መሀል መስመር የማይሰመረው",
    options: [
      "ሀ/ ትራፊክ የማይበዛበት",
      "ሐ/ ደገት እና ቁለት መንገድ ላይ",
      "ለ/ ግልፅ ያልሆነ መንገድ ላይ",
      "መ/ ሁሉም መልስ ነው",
    ],
    answer: "ሀ/ ትራፊክ የማይበዛበት",
  },
  {
    question: "32. ከሚከተሉት ውስጥ አፕሬሽን ማንዋል ውስጥ የሚመደበው",
    options: [
      "ሀ/ ከንዴላ አጽድቶ መግጠም",
      "ሐ/ ማርሽ አጠቃቀም",
      "ለ/ ወንበር ማስተካከል",
      "መ/ ከ ሀ ውጪ ሁሉም መልስ ነው",
    ],
    answer: "መ/ ከ ሀ ውጪ ሁሉም መልስ ነው",
  },
  {
    question:
      "33. ሞተር የሚያስፈልገው የሙቀት ደረጃ እስኪያገኝ ውሃ ከሞተር ወደ ራዲያተር እንዳይመለስ ዘግቶ የሚቆይ",
    options: ["ሀ/ የውሃ ፓምፕ", "ለ/ ቾክ ቫልቨ", "ሐ/ ቴርሞሰታት", "መ/ የራድያተር ክዳን"],
    answer: "ሐ/ ቴርሞሰታት",
  },
  {
    question: "34. አንድ ባለ አንድ አቅጣጫ መንገድ በረድፍ ሲካፋፈል ትከክል የሆነው የቱ ነው",
    options: [
      "ሀ/ ወደ መጡበት መመለስ ይቻላል",
      "ለ/ ረድፍ መቀያየር ክልክል ነው",
      "ሐ/ ተሸከርካሪን በግራ እና ቀኝ ማቆም ይቻላል",
      "መ/ መልስ የለም",
    ],
    answer: "መ/ መልስ የለም",
  },
  {
    question: "35. ተሸከርካሪን በከተማ ክልል ውጪ ማቆም የተከለከለበት ስዓት",
    options: ["ሀ / 48 ሰዓት", "ለ/ 6 ስዓት", "ሐ/ ሁለት ቀን", "መ/ ሀ እና ሐ መልስ ነው"],
    answer: "ለ/ 6 ስዓት",
  },
  {
    question: "36. እራሱን አቃጥሎ ሌሎች የኤሌክትሪክ ክፍል እንዳይቃጠል የሚከላከለው",
    options: ["ሀ/ ፊውዝ", "ለ/ ቁልፍ", "ሐ/ ባትሪ", "መ/ መልስ የለም"],
    answer: "ሀ/ ፊውዝ",
  },
  {
    question:
      "37. በስሜት ህዋሳቶቻችን አማካኝነት ከሚደርሱን መረጃዎች መካከል ዋናውን ተፈላጊውን የመምረጥ ሂደት ነው",
    options: ["ሀ/ ትኩረት", "ለ/ ማስተዋል", "ሐ / ሀ እና ለ መልስ ነው", "መ/መልስ የለም"],
    answer: "ሀ/ ትኩረት",
  },
  {
    question:
      "38. አሸከርካሪዎች ከተለያየ አቅጣጫ ሊገጥማቸው የሚችለውን አደጋ አይተን እርምጃ ለመውሰድ እግራቸው ከነዳጅ መሰጫ ፔዳል ወዳል ወደ ፍሬን ለመውሰድ የሚፈጅብን 0.075 ማይክሮ ሰከንድ ነው",
    options: ["ሀ/እውነት", "ለ/ ሀሰት"],
    answer: "ለ/ ሀሰት",
  },
  {
    question: "39. የተሸከረካሪው ፍጥነት በስዓት ከ 50 -60 ኪ/ሜ ሲያሽከረክር የማቆሚያው ርቀት በሜትር",
    options: ["ሀ/30 ሜትር", "ለ/ 20 ሜትር", "ሐ/ 25 ሜትር", "መ/ 15 ሜትር"],
    answer: "ሀ/30 ሜትር",
  },
  {
    question: "40. የሰው ልጅ ባህረይ የውርስ እና የአከባቢ የጋራ ውጤት ነው ፡፡",
    options: ["ሀ/ እውነት", "ለ/ ሀሰት"],
    answer: "ሀ/ እውነት",
  },
  {
    question: "41. በአብዛኛው ከ 80-90 አካባቢ ለማወቅ እና ስለ አካባቢን መረጃ ለመሰብስብ የሚያስችለው",
    options: ["ሀ/ በመስማት", "ለ/ መዳሰስ", "ሐ/ በማየት", "መ/ ሁሉመ መልስ ነው"],
    answer: "ሐ/ በማየት",
  },
  {
    question: "42. ከሚከተሉት ውስጥ አንዱ የመገደኛ አነዳድ ሆኖ ትግስት ማጣት ውስጥ የሚመደበው",
    options: [
      "ሀ/ መሽሎክ ሎክ",
      "ሐ/ ከተፈቀደው ፍጥነት በላይ ማሽከረከር",
      "ለ/ የትራፊክ መብራት ማክበር",
      "መ/ ሀ እና ሐ መልስ ነው",
    ],
    answer: "መ/ ሀ እና ሐ መልስ ነው",
  },
  {
    question:
      "43. አሽከርካዎች ወደ መስቀለኛ መንገድ ስንጠጋ ፍጥነታችንን ቀንሰን ግራ ቀኝ አይተን ጥንቃቄ አድርገን እንድናልፍ የሚበራው የትራፊክ መብራት",
    options: ["ሀ/ አረንÕዴ", "ለ/ ቢጫ", "ሐ/ ቀይ", "መ/ መልሰ የለም"],
    answer: "ለ/ ቢጫ",
  },
  {
    question: "44. በባህሪ እና የአይምሮ አስተሳሰብ ሂደትን ሳይንሳዊ በሆነ መንገድ የሚያጠና",
    options: ["ሀ/ ባህሪ", "ለ/ ስነ ምግባር", "ሐ/ የማሽከርከር ስነ ባህሪ", "መ/ መልስ የለም"],
    answer: "ሐ/ የማሽከርከር ስነ ባህሪ",
  },
  {
    question:
      "45. መልካሙን እና መጥፎውን ለመለየት የሚያስችል እና መጥፎውን በመተው መልካሙን እንድንከተል የሚያበረታታ አሴት",
    options: ["ሀ/ ሙያ", "ለ/ ስነ-ምግባር", "ሐ/ የሙያ ስነ-ምግባር", "መ/ ለ እና ሐ መልስ ነው"],
    answer: "ለ/ ስነ-ምግባር",
  },
  {
    question:
      "46. በቤንዝን ሞተር ላይ የታመቀውን አየር እና ቤንዝን በማቀጣጠል ሃይል እንዲፈጠር የሚረዳ ክፍል ሰፓርክ (ካንዴላ) ነው፡፡",
    options: ["ሀ/ እውነት", "ለ/ ሀሰት"],
    answer: "ሀ/ እውነት",
  },
  {
    question: "47. አሸከርካሪው ጉዞ ከመጀመሩ በፊት ማድረግ የሚገባው ነገር ውሰጥ የማይካትተው",
    options: [
      "ሀ/ የነዳጅ መጠን ማረጋገጥ",
      "ሐ/ የጎማ ንፋሰ መጠን መቀነሰ",
      "ለ/ የሞተር ዘይት ማርጋገጥ",
      "መ/ ሁሉም መልሰ ነው",
    ],
    answer: "ሐ/ የጎማ ንፋሰ መጠን መቀነሰ",
  },
  {
    question: "48. ጤነኛ የሆነ አሸከርካሪ የመወሰን ችሎታው አጠራጣሪ ነው ፡፡",
    options: ["ሀ/ እውነት", "ለ/ ሀሰት"],
    answer: "ለ/ ሀሰት",
  },
  {
    question:
      "49. ጄነርተር እያመነጨ የሚያሰተላልፈውን የኤለትሪክ ሃይል እና ባትሪ ከልክ በላይ እንዳይሞላ የሚቆጣጠር መሳርያ",
    options: ["ሀ/ ዲናሞ", "ለ/ ሞተር", "ሐ/ ሬጉሌተር", "መ/ ሁሉም መልሰ ነው"],
    answer: "ሐ/ ሬጉሌተር",
  },
  {
    question: "50. የባትሪ ተርሚናሎች ጠብቀው ያለመታሰር ሞተር ከማይነሳባቸው ምክንያቶች ውሰጥ ሊጠቀሰ ይችላል",
    options: ["ሀ/ እውነት", "ለ/ ሀሰት"],
    answer: "ሀ/ እውነት",
  },
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showScore, setShowScore] = useState(false);

  const handleAnswerSelect = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option,
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowScore(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowScore(false);
  };

  const score = Object.keys(selectedAnswers).reduce((total, key) => {
    return selectedAnswers[key] === questions[key].answer ? total + 1 : total;
  }, 0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      {showScore ? (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          {score === questions.length && <Confetti />}
          <h2 className="text-2xl font-bold mb-4">
            Your Score: {score}/{questions.length}
          </h2>
          <button
            onClick={handleRestart}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Restart Quiz
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">
            Question {currentQuestion + 1} of {questions.length}
          </h2>
          <p className="mb-4">{questions[currentQuestion].question}</p>
          <div className="flex flex-col gap-3 mb-4">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswerSelect(option)}
                className={`px-4 py-2 rounded border ${
                  selectedAnswers[currentQuestion] === option
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                } transition`}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className={`px-4 py-2 rounded ${
                currentQuestion === 0
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-yellow-500 hover:bg-yellow-600 text-white"
              } transition`}
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-4 py-2 rounded bg-green-500 hover:bg-green-600 text-white transition"
            >
              {currentQuestion === questions.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;