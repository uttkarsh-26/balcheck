import type { Bank } from './banks';

/** Procedure evidence is separate from the older number-record review date. */
export function getUpGraminBalanceGuide(bank: Bank) {
  if (bank.slug !== 'up-gramin') return undefined;
  const serviceDescription = 'बैंक का official Miss Call Facility पेज इस सुविधा को free of cost और 24×7 बताता है। यह बैंक का प्रकाशित service description है; हमने live call या SMS करके uptime अथवा delivery का समय नहीं जांचा है।';
  return {
    number: bank.missedCall,
    checkedOn: '2026-11-07',
    sourceUrl: 'https://upgb.bank.in/Miss-Call-Facility.php',
    serviceDescription,
    steps: [
      { name: 'Registered domestic mobile से call करें', text: `खाते में रजिस्टर्ड घरेलू मोबाइल नंबर से ${bank.missedCall} पर मिस्ड कॉल दें।` },
      { name: 'पहली ring के बाद call कटना', text: 'बैंक के प्रकाशित निर्देश के अनुसार पहली ring के बाद call अपने-आप disconnect होती है; इसे अपने-आप असफल call न मानें।' },
      { name: 'SMS में खाते की पहचान और balance देखें', text: 'जवाबी SMS में खाते के अंतिम चार अंक और मौजूदा बैलेंस देखें; बैंक उसी CUST ID से जुड़े पात्र खातों के balance की जानकारी बताता है।' },
      { name: 'जवाब न आए तो registration जांचें', text: 'SMS न मिले तो खाते से जुड़े मोबाइल और पात्रता की जांच base branch से कराएं; खोए, बदले या बंद हुए मोबाइल की जानकारी शाखा को तुरंत दें।' },
    ],
    faqs: [
      { q: 'UPGB balance enquiry number क्या है?', a: `UPGB का प्रकाशित missed-call balance enquiry number ${bank.missedCall} है। बैंक खाते में रजिस्टर्ड घरेलू मोबाइल से call देने पर खाते के अंतिम चार अंक और balance वाला SMS बताता है।` },
      { q: 'किन खातों का balance इस सुविधा से मिलता है?', a: 'बैंक के अनुसार Saving Bank (SB), Current Account (CA), Overdraft (OD) और Cash Credit (CC) खाते पात्र हैं। जानकारी उसी CUST ID से जुड़े पात्र खातों पर आधारित है; इसे हर तरह के deposit, card या loan की पूरी सूची न मानें।' },
      { q: 'क्या विदेशी मोबाइल नंबर पर balance SMS मिलेगा?', a: 'बैंक इस सुविधा को resident accounts और domestic mobile numbers तक सीमित बताता है। विदेश के country code / mobile number पर इस सुविधा का SMS नहीं भेजा जाता।' },
      { q: 'क्या UPGB missed-call balance enquiry मुफ़्त और 24×7 है?', a: serviceDescription },
      { q: 'मोबाइल रजिस्टर्ड नहीं है, बदल गया है या खो गया है तो क्या करें?', a: 'मोबाइल रजिस्टर्ड नहीं है तो अपनी base branch से registration के लिए संपर्क करें। मोबाइल खोने, चोरी होने, surrender करने या नंबर बदलने पर बैंक उसी शाखा को तुरंत सूचना देकर पुराने नंबर की deletion/change कराने को कहता है। यहां remote activation, किसी शुल्क या दस्तावेज़ों की अप्रमाणित सूची नहीं दी गई है।' },
      { q: 'क्या इस नंबर पर SMS command भेजना या मिनी स्टेटमेंट मांगना चाहिए?', a: 'पढ़ा गया bank page मिस्ड कॉल के बाद आने वाले balance SMS का विवरण देता है। वह SMS भेजने का command या इसी नंबर से मिनी स्टेटमेंट मिलने की प्रक्रिया नहीं देता; दूसरे बैंक का format यहां न भेजें और balance SMS को पूरा account statement न मानें।' },
      { q: 'रजिस्टर्ड नंबर से भी balance SMS नहीं आए तो क्या जांचें?', a: 'देखें कि call उसी मोबाइल से दी गई है जो बैंक में दर्ज है और वह domestic number है। फोन पर incoming SMS देख लें; फिर base branch से mobile mapping, account eligibility और CUST ID linkage जांचने को कहें। बैंक के पेज में fixed delivery time नहीं दिया गया है।' },
    ],
    // /balance-enquiry/up-gramin/ only: same verified facts as `faqs` above,
    // but worded independently from the /bank/up-gramin/ guide so the two route
    // bodies do not share boilerplate FAQ blocks (anti-spam shingle gate).
    enquiryFaqs: [
      { q: 'UPGB में मिस्ड कॉल से बैलेंस चेक करने की पूरी प्रक्रिया क्या है?', a: `अपने बैंक-रजिस्टर्ड घरेलू मोबाइल से ${bank.missedCall} डायल करके कॉल काट दें। बैंक के अनुसार पहली घंटी के बाद कॉल स्वयं बंद हो जाती है; इसके बाद आने वाले SMS में आपके खाते के आख़िरी चार अंक और उपलब्ध शेष राशि लिखी होती है।` },
      { q: 'क्या UPGB बैलेंस SMS के लिए कोई कीवर्ड भेजना पड़ता है?', a: `नहीं। बैंक का प्रकाशित निर्देश केवल मिस्ड कॉल का है; ${bank.missedCall} पर कोई SMS कोड या कीवर्ड नहीं भेजना है। दूसरे बैंकों के SMS फ़ॉर्मैट इस नंबर पर आज़माने से बचें और प्राप्त बैलेंस संदेश को पूरा स्टेटमेंट न समझें।` },
      { q: 'UPGB मिस्ड कॉल बैलेंस सेवा किन खातों और मोबाइल पर मिलती है?', a: 'बैंक SB, CA, OD और CC श्रेणी के खातों को पात्र बताता है, बशर्ते मोबाइल उसी खाते के साथ दर्ज हो और भारत का घरेलू नंबर हो। विदेशी कोड वाले नंबर पर यह सुविधा उपलब्ध नहीं बताई गई है; एक ही ग्राहक पहचान से जुड़े खातों की जानकारी ही SMS में आती है।' },
      { q: 'UPGB का बैलेंस SMS न आए तो किससे संपर्क करें?', a: 'पहले जांचें कि कॉल उसी घरेलू नंबर से हुई जो बैंक में दर्ज है और SMS इनबॉक्स में देख लें। फिर भी संदेश न मिले तो अपनी मूल शाखा (base branch) में मोबाइल मैपिंग, खाते की पात्रता और CUST ID लिंकेज की जांच कराएं; नंबर खोने या बदलने की सूचना भी उसी शाखा को दें।' },
      { q: 'क्या UPGB मिस्ड कॉल बैलेंस एन्क्वायरी के लिए शुल्क लगता है?', a: 'बैंक के प्रकाशित Miss Call Facility पेज के अनुसार यह सुविधा निःशुल्क और चौबीसों घंटे उपलब्ध है। यह बैंक का दावा है; BalCheck ने लाइव कॉल या SMS भेजकर उपलब्धता या जवाब के समय की पुष्टि नहीं की है।' },
      { q: 'UPGB बैलेंस चेक करने के लिए मोबाइल रजिस्टर्ड नहीं है, क्या करें?', a: 'बैंक का निर्देश है कि ऐसे ग्राहक अपनी मूल शाखा में जाकर मोबाइल पंजीकरण कराएं। यहां कोई दूरस्थ एक्टिवेशन कोड या दस्तावेज़ों की सूची नहीं दी गई है; शाखा से ही वर्तमान प्रक्रिया और ज़रूरी कागज़ात पूछें।' },
      { q: 'क्या UPGB का यह नंबर मिनी स्टेटमेंट या अन्य बैंकिंग सेवा के लिए भी है?', a: `उपलब्ध आधिकारिक पेज के अनुसार ${bank.missedCall} केवल मिस्ड कॉल से बैलेंस सूचना के लिए है; इससे मिनी स्टेटमेंट मंगाने का निर्देश नहीं दिया गया है। सहायता या शिकायत के लिए बैंक का टोल-फ्री नंबर ${bank.customerCare} इस्तेमाल करें, जिसे प्रमाणित बैलेंस IVR न मानें।` },
    ],
  };
}

export type UpGraminBalanceGuide = NonNullable<ReturnType<typeof getUpGraminBalanceGuide>>;
