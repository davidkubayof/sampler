# 🎵 Music Sampler

סמפלר מוזיקלי: גריד שבו לוחצים על משבצות ויוצרים לופ של ביט או מלודיה.

## מה יש
- גריד עריכה עם מספר עמודות משתנה, ושורה לכל תו
- ניגון עם נגן/עצור, איפוס, לופ, מהירות ווליום
- כמה כלים מובנים
- שרת שמגיש את קבצי האודיו לפי כלי, עם מיפוי תווים לקבצים
- שמירת המצב הנוכחי ב-MongoDB

## הרצה
**שרת**
```bash
cd server
npm install
cp .env.example .env   
npm run dev            
```

**לקוח**
```bash
cd client
npm install
npm run dev
```

## טכנולוגיות
React (Vite) · Node.js + Express 5 · MongoDB Atlas + Mongoose