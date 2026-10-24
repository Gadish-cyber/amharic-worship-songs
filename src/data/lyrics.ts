import { BookOpen, Cross, Music2, Sparkles, Users } from "lucide-react";

export interface Song {
  id: number;
  title: string;
  artist: string;
  category: string;
  lyrics: string;
  createdAt: number;
  isFavorite?: boolean;
}

export const categories = [
  { name: "Worship", amharic: "አምልኮ", icon: Cross },
  { name: "Praise", amharic: "ምስጋና", icon: Music2 },
  { name: "Choir", amharic: "መዘምራን", icon: Users },
  { name: "Youth", amharic: "ወጣቶች", icon: Sparkles },
  { name: "Old Mezmur", amharic: "የቆዩ መዝሙሮች", icon: BookOpen },
];

export const songsData: Song[] = [
  {
    id: 1,
    title: "እግዚአብሔር ታላቅ ነው",
    artist: "Choir",
    category: "Worship",
    lyrics: "እግዚአብሔር ታላቅ ነው\nክብሩ ይሙላ ምድርን\nስሙን እናመስግን ዘወትር\nታላቅ ነው እግዚአብሔር\n\nበሰማይ ላይ ያለ አምላክ\nበምድር ላይ ያለ ጌታ\nስምህን እናመሰግናለን\nአንተ ታላቅ ነህ\n\nክብር ለአንተ ይሁን\nምስጋና ለአንተ ይሁን\nአምላካችን ታላቅ ነው\nለዘላለም ይኑር",
    createdAt: Date.now() - 86400000 * 1,
  },
  {
    id: 2,
    title: "ስምህን አመሰግናለሁ",
    artist: "Aster Abebe",
    category: "Praise",
    lyrics: "ስምህን አመሰግናለሁ\nጌታ ሆይ ስምህን\nለበረከትህ ሁሉ\nስምህን አመሰግናለሁ\n\nበጠዋት ስነሳ\nስምህን እጠራለሁ\nበማታ ስተኛ\nስምህን አመሰግናለሁ\n\nለፍቅርህ ምስጋና\nለጸጋህ ምስጋና\nለሁሉ ነገር\nስምህን አመሰግናለሁ",
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 3,
    title: "የዘላለም ንጉሥ",
    artist: "Dawit Muluneh",
    category: "Worship",
    lyrics: "የዘላለም ንጉሥ\nበዙፋንህ ላይ ተቀመጥ\nአንተ ብቻ ነህ አምላክ\nየዘላለም ንጉሥ\n\nመላእክት ይሰግዱልሃል\nሱራፌል ይዘምሩልሃል\nቅዱስ ቅዱስ ቅዱስ\nየሠራዊት ጌታ\n\nምድር በክብርህ ሞላች\nሰማይ በግርማህ ተሞላ\nየዘላለም ንጉሥ\nአንተ ብቻ ነህ",
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 4,
    title: "ፍቅርህ ታላቅ ነው",
    artist: "Bereket Tesfaye",
    category: "Praise",
    lyrics: "ፍቅርህ ታላቅ ነው\nከሰማይ በላይ ነው\nጸጋህ ይበቃኛል\nፍቅርህ ታላቅ ነው\n\nበጨለማ ጊዜ\nብርሃን ሆንህልኝ\nበችግር ጊዜ\nመጠጊያ ሆንህልኝ\n\nአመሰግንሃለሁ\nእወድሃለሁ\nፍቅርህ ታላቅ ነው\nለዘላለም",
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 5,
    title: "ቅዱስ ቅዱስ ቅዱስ",
    artist: "Choir",
    category: "Choir",
    lyrics: "ቅዱስ ቅዱስ ቅዱስ\nየሠራዊት ጌታ\nሰማይና ምድር\nበክብርህ ሞሉ\n\nሆሣዕና በአርያም\nሆሣዕና በአርያም\nቡሩክ የመጣ\nበእግዚአብሔር ስም\n\nክብር ይሁን ለአብ\nክብር ይሁን ለወልድ\nክብር ይሁን ለመንፈስ ቅዱስ\nለዘላለም አሜን",
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 6,
    title: "አንተ ነህ መድኃኒቴ",
    artist: "Aster Abebe",
    category: "Worship",
    lyrics: "አንተ ነህ መድኃኒቴ\nአንተ ነህ አዳኝዬ\nከአንተ በቀር ማንም\nሊያድነኝ አይችልም\n\nበመስቀልህ ላይ\nስለ እኔ ሞትህ\nደምህን አፈሰስህ\nስለ ኃጢአቴ\n\nአመሰግንሃለሁ\nአከብርሃለሁ\nአንተ ነህ መድኃኒቴ\nለዘላለም",
    createdAt: Date.now() - 86400000 * 6,
  },
  {
    id: 7,
    title: "የምስጋና መዝሙር",
    artist: "Dawit Muluneh",
    category: "Praise",
    lyrics: "የምስጋና መዝሙር\nለአምላካችን\nእናቀርባለን\nበደስታ በፍቅር\n\nእጆቻችንን እናነሳ\nድምፃችንን እናሰማ\nለአምላካችን ዘምሩ\nየምስጋና መዝሙር\n\nበዘፈን በጭፈራ\nበእልልታ በሆታ\nለጌታ እንዘምር\nየምስጋና መዝሙር",
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 8,
    title: "ጌታ ሆይ ና",
    artist: "Bereket Tesfaye",
    category: "Youth",
    lyrics: "ጌታ ሆይ ና\nወደ ህይወቴ ና\nልብን አድስልኝ\nጌታ ሆይ ና\n\nበአንተ ያለ ህይወት\nትርጉም የለውም\nበአንተ ያለ ቀን\nጨለማ ነው\n\nና ጌታ ሆይ ና\nልብን ንካልኝ\nነፍስን አድስልኝ\nጌታ ሆይ ና",
    createdAt: Date.now() - 86400000 * 8,
  },
  {
    id: 9,
    title: "በጸሎት እጠራሃለሁ",
    artist: "Choir",
    category: "Old Mezmur",
    lyrics: "በጸሎት እጠራሃለሁ\nጌታ ሆይ ስማኝ\nከልብ እጮኸሃለሁ\nድምፄን ስማ\n\nበችግር ጊዜ\nአንተን እጠራለሁ\nበደስታ ጊዜ\nአንተን አመሰግናለሁ\n\nጌታ ሆይ ስማኝ\nጸሎቴን ቀበል\nበጸሎት እጠራሃለሁ\nዘወትር",
    createdAt: Date.now() - 86400000 * 9,
  },
  {
    id: 10,
    title: "ድንቅ ነህ አምላኬ",
    artist: "Aster Abebe",
    category: "Worship",
    lyrics: "ድንቅ ነህ አምላኬ\nድንቅ ነህ ጌታዬ\nስራህን ሳይ\nድንቅ ነህ እላለሁ\n\nሰማይን ፈጠርህ\nምድርን መሰረትህ\nባህርን ወሰንህ\nድንቅ ነህ አምላኬ\n\nሰውን ፈጠርህ\nበአርአያህ ሰራህ\nድንቅ ነህ አምላኬ\nለዘላለም",
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 11,
    title: "ኑ ለእግዚአብሔር እንዘምር",
    artist: "Choir",
    category: "Choir",
    lyrics: "ኑ ለእግዚአብሔር እንዘምር\nኑ ለጌታ እንዘምር\nበአንድ ልብ በአንድ ድምፅ\nለአምላካችን እንዘምር\n\nበመዝሙር እናመስግነው\nበዝማሬ እንጠራው\nስሙ ክቡር ነው\nስሙ ቅዱስ ነው\n\nኑ ሁላችን እንዘምር\nኑ ሁላችን እናምልክ\nለእግዚአብሔር ክብር\nለዘላለም አሜን",
    createdAt: Date.now() - 86400000 * 11,
  },
  {
    id: 12,
    title: "የልጅነት ጸጋ",
    artist: "Dawit Muluneh",
    category: "Youth",
    lyrics: "የልጅነት ጸጋ ሰጠኸኝ\nአባት ብዬ እጠራሃለሁ\nወደ አንተ እቀርባለሁ\nበልጅነት ጸጋ\n\nፍርሃት የለብኝ\nጭንቀት የለብኝ\nአባቴ ከእኔ ጋር ነው\nየልጅነት ጸጋ\n\nአመሰግንሃለሁ አባቴ\nአፈቅርሃለሁ ጌታዬ\nየልጅነት ጸጋ\nለዘላለም",
    createdAt: Date.now() - 86400000 * 12,
  },
  {
    id: 13,
    title: "መልካም እረኛ",
    artist: "Bereket Tesfaye",
    category: "Old Mezmur",
    lyrics: "መልካም እረኛ ነህ\nየበጎችህ ጠባቂ\nበለመለመ ሜዳ\nታሰማራኛለህ\n\nበፀጥታ ውሃ ዳር\nትመራኛለህ\nነፍሴን ትመልሳለህ\nመልካም እረኛ ነህ\n\nበሞት ጥላ ሸለቆ\nብሄድ እንኳ\nአልፈራም አንተ ከእኔ\nጋር ነህና",
    createdAt: Date.now() - 86400000 * 13,
  },
  {
    id: 14,
    title: "ዛሬ ቀን ነው",
    artist: "Aster Abebe",
    category: "Praise",
    lyrics: "ዛሬ ቀን ነው\nየደስታ ቀን ነው\nጌታ ሰራልን\nዛሬ ቀን ነው\n\nእንደሰት እንዘምር\nእንደሰት እናምልክ\nጌታ ሰራልን\nየደስታ ቀን\n\nሃሌ ሉያ ሃሌ ሉያ\nሃሌ ሉያ ለጌታ\nዛሬ ቀን ነው\nየደስታ ቀን",
    createdAt: Date.now() - 86400000 * 14,
  },
  {
    id: 15,
    title: "አዲስ መዝሙር",
    artist: "Dawit Muluneh",
    category: "Praise",
    lyrics: "አዲስ መዝሙር ዘምሩ\nለእግዚአብሔር ዘምሩ\nአዲስ መዝሙር ዘምሩ\nለጌታ ዘምሩ\n\nድንቅ ነገር ሰራ\nታላቅ ነገር አደረገ\nአዲስ መዝሙር ዘምሩ\nለአምላካችን\n\nምድር ሁሉ ዘምሩ\nሕዝብ ሁሉ ዘምሩ\nአዲስ መዝሙር\nለእግዚአብሔር",
    createdAt: Date.now() - 86400000 * 15,
  },
];

export const artists = [...new Set(songsData.map((s) => s.artist))].sort();
