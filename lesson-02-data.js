"use strict";
window.LESSON_02_DATA = {
  words: [
    {id:"word-01",zh:"请问",py:"qǐngwèn",en:"May I ask…",parts:"请 please · 问 ask"},
    {id:"word-02",zh:"你",py:"nǐ",en:"(singular) you"},
    {id:"word-03",zh:"叫",py:"jiào",en:"be called as"},
    {id:"word-04",zh:"什么",py:"shénme",en:"what"},
    {id:"word-05",zh:"名字",py:"míngzi",en:"name",parts:"名 name · 字 character"},
    {id:"word-06",zh:"我",py:"wǒ",en:"I; me"},
    {id:"word-07",zh:"不",py:"bù",en:"not; no"},
    {id:"word-08",zh:"是",py:"shì",en:"be"},
    {id:"word-09",zh:"对不起",py:"duìbuqǐ",en:"sorry"},
    {id:"word-10",zh:"没关系",py:"méi guānxi",en:"that’s all right; never mind",parts:"没 no · 关系 impact / importance, here"},
    {id:"word-11",zh:"没事",py:"méishì",en:"it doesn’t matter",parts:"没 not have · 事 matter / trouble",extra:true},
    {id:"word-12",zh:"很",py:"hěn",en:"very"},
    {id:"word-13",zh:"高兴",py:"gāoxìng",en:"glad; happy"},
    {id:"word-14",zh:"认识",py:"rènshi",en:"know; become acquainted with"},
    {id:"word-15",zh:"也",py:"yě",en:"also; too"}
  ],
  countries: [
    {id:"country-01",zh:"中国",py:"Zhōngguó",en:"China",parts:"中 middle / centre · 国 country"},
    {id:"country-02",zh:"美国",py:"Měiguó",en:"United States",parts:"美 beautiful"},
    {id:"country-03",zh:"英国",py:"Yīngguó",en:"United Kingdom",parts:"英 outstanding"},
    {id:"country-04",zh:"法国",py:"Fǎguó",en:"France",parts:"法 law / method"},
    {id:"country-05",zh:"德国",py:"Déguó",en:"Germany",parts:"德 virtue"}
  ],
  dialogues: [
    {id:"dialogue-01",title:"What’s your name?",page:6,intro:"Wang Yifei asks Chen Tianzhong his name.",lines:[
      {id:"dialogue-01-line-01",speaker:"Wang Yifei",zh:"请问，你叫什么名字？",py:["Qǐng","wèn","nǐ","jiào","shén","me","míng","zi"],en:"May I ask, what’s your name?"},
      {id:"dialogue-01-line-02",speaker:"Chen Tianzhong",zh:"我叫陈天中。",py:["Wǒ","jiào","Chén","Tiān","zhōng"],en:"My name is Chen Tianzhong."}
    ]},
    {id:"dialogue-02",title:"Sorry, wrong person!",page:7,intro:"Chen Tianzhong mistakes Bai Jiayue for Annie.",lines:[
      {id:"dialogue-02-line-01",speaker:"Chen Tianzhong",zh:"你好，安妮！",py:["Ní","hǎo","Ān","nī"],en:"Hello, Annie!"},
      {id:"dialogue-02-line-02",speaker:"Bai Jiayue",zh:"你好，陈天中！我不是安妮，我是白家月。",py:["Ní","hǎo","Chén","Tiān","zhōng","Wǒ","bú","shì","Ān","nī","wǒ","shì","Bái","Jiā","yuè"],en:"Hello, Chen Tianzhong! I’m not Annie—I’m Bai Jiayue."},
      {id:"dialogue-02-line-03",speaker:"Chen Tianzhong",zh:"对不起！",py:["Duì","bu","qǐ"],en:"Sorry!"},
      {id:"dialogue-02-line-04",speaker:"Bai Jiayue",zh:"没关系！",py:["Méi","guān","xi"],en:"That’s okay!"}
    ],alternative:{id:"extra-meishi",zh:"没事！",py:["Méi","shì"],en:"It doesn’t matter!"}},
    {id:"dialogue-03",title:"Nice to meet you",page:8,intro:"Li Wen and Bai Jiayue meet for the first time.",lines:[
      {id:"dialogue-03-line-01",speaker:"Li Wen",zh:"你好！我叫李文。",py:["Ní","hǎo","Wǒ","jiào","Lǐ","Wén"],en:"Hello! My name is Li Wen."},
      {id:"dialogue-03-line-02",speaker:"Bai Jiayue",zh:"你好！我叫白家月。",py:["Ní","hǎo","Wǒ","jiào","Bái","Jiā","yuè"],en:"Hello! My name is Bai Jiayue."},
      {id:"dialogue-03-line-03",speaker:"Li Wen",zh:"很高兴认识你。",py:["Hěn","gāo","xìng","rèn","shi","nǐ"],en:"Nice to meet you."},
      {id:"dialogue-03-line-04",speaker:"Bai Jiayue",zh:"认识你我也很高兴。",py:["Rèn","shi","nǐ","wǒ","yě","hěn","gāo","xìng"],en:"Nice to meet you too."}
    ]}
  ],
  exercises: [
    {q:"You want to ask someone’s name politely. What do you say?",answers:[{zh:"请问，你叫什么名字？",py:"Qǐngwèn, nǐ jiào shénme míngzi?",audio:"dialogue-01-line-01"}]},
    {q:"Translate into Chinese: “My name is Chen Tianzhong.”",answers:[{zh:"我叫陈天中。",py:"Wǒ jiào Chén Tiānzhōng.",audio:"dialogue-01-line-02"}]},
    {q:"What is the Chinese word for “name”?",answers:[{zh:"名字",py:"míngzi · name",audio:"word-05"}]},
    {q:"Say in Chinese: “I’m not Annie. I’m Bai Jiayue.”",answers:[{zh:"我不是安妮，我是白家月。",py:"Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè."}]},
    {q:"You call someone by the wrong name. How do you say sorry?",answers:[{zh:"对不起！",py:"Duìbuqǐ!",audio:"dialogue-02-line-03"}]},
    {q:"Someone says “Sorry!” Give a friendly reply in Chinese.",answers:[{zh:"没关系！",py:"Méi guānxi!",audio:"dialogue-02-line-04"},{zh:"没事！",py:"Méishì!",audio:"extra-meishi"}]},
    {q:"You meet someone for the first time. Say “Nice to meet you.”",answers:[{zh:"很高兴认识你。",py:"Hěn gāoxìng rènshi nǐ.",audio:"dialogue-03-line-03"}]},
    {q:"Reply in Chinese: “Nice to meet you too.”",answers:[{zh:"认识你我也很高兴。",py:"Rènshi nǐ wǒ yě hěn gāoxìng.",audio:"dialogue-03-line-04"}]},
    {q:"How do you say “United States” in Chinese?",answers:[{zh:"美国",py:"Měiguó",audio:"country-02"}]},
    {q:"How do you say “Germany” in Chinese?",answers:[{zh:"德国",py:"Déguó",audio:"country-05"}]}
  ]
};
