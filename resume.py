from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from pypdf import PdfReader
import pypdfium2 as pdf
out='assets/Arkadiy-Vuta.pdf'
c=Canvas(out,pagesize=(595,842)); c.setTitle('Arkadiy Vuta | Software Developer');c.setAuthor('Arkadiy Vuta')
ink='#102233'; accent='#216581'
def text(x,y,s,z=11,f='Helvetica',color=ink,url=None):
 c.setFont(f,z);c.setFillColor(HexColor(color));c.drawString(x,842-y,s)
 if url:c.linkURL(url,(x,839-y,x+c.stringWidth(s,f,z),842-y+z))
def line(y):
 c.setStrokeColor(HexColor('#a2bfcc'));c.line(48,842-y,547,842-y)

c.drawImage('assets/header.png',0,688,595,154)
text(38,179,'SOFTWARE DEVELOPER    /    GERMANY',10,'Courier-Bold',accent)
text(38,202,'vutaarkadii@gmail.com',11,color=ink,url='mailto:vutaarkadii@gmail.com')
text(226,202,'github.com/REPIRK',11,color=ink,url='https://github.com/REPIRK')
text(424,202,'t.me/KRI14159',11,color=ink,url='https://t.me/KRI14159')
line(218)
text(38,246,'SELECTED WORK',11,'Courier-Bold',accent)
text(415,246,'OPEN PROJECT LINKS',9,'Courier',accent)
rows=[
('Watershed','Unreal Engine 5   /   ArkForge','https://www.fab.com/listings/56f20650-84af-4917-a3c4-9d3157a9498b','Built a water simulation connecting oceans, rivers, rain and containers. Tracked water by the litre and used the height above a leak to determine how far a stream travels.'),
('Asya','Python   /   aiogram   /   SQLite   /   Azure','https://t.me/heyasyabot','Developed a bilingual Telegram companion. Combined conversation, image input and memory updates in a single model call. Added a fallback for outages and deployed the bot on Azure.'),
('Car Wash Crew','Solo developer   /   In development','https://store.steampowered.com/app/5585990/Car_Wash_Crew/','Developing a cooperative game for one to four players. Players handle customer orders, share tasks and expand a roadside car wash in solo, online or LAN sessions.'),
('The Quire','Desktop application   /   Team project','https://thequire.app/','Proposed a unified viewer for different file formats. Worked on the interface, PDF support and release preparation as the team expanded the viewer into a collaborative workspace.'),
('ArkForge','Unreal Engine tools   /   Fab','https://www.fab.com/sellers/ArkForge','Published developer tools including Fake Interior Pro v2 for window parallax and EchoPath for recording player actions and replaying them alongside the player in puzzles.')]

rows[4]=('Quoridor','C#   /   .NET   /   WebAssembly','https://REPIRK.github.io/quoridor/','Built a board game engine using bitboards, alpha-beta search and a transposition table. The game runs on Windows and in a browser.')
rows=[rows[i] for i in [0,4,1,2,3]]
for i,(name,meta,url,body) in enumerate(rows):
 y=283+i*93
 text(38,y,str(i+1).zfill(2),10,'Courier',accent)
 text(73,y,name,18,'Helvetica-Bold',ink,url)
 text(73,y+17,meta,9,'Helvetica',accent)
 for k,t in enumerate(simpleSplit(body,'Helvetica',11,260)):text(291,y-3+14*k,t,11)
 text(73,y+39,'Play online >' if i==1 else 'View project >',10,'Helvetica',accent,url)
 if i<4:line(y+59)
c.setFillColor(HexColor('#edf4fa'));c.rect(0,0,595,98,fill=1,stroke=0)
text(38,774,'ENGINEERING',10,'Courier-Bold',accent)
text(38,797,'C++   /   Unreal Engine 5   /   Blueprint   /   HLSL   /   C#   /   Python   /   SQLite   /   Azure',11)
c.save()
p=PdfReader(out);assert len(p.pages)==1 and len(p.pages[0]['/Annots'])==13 and 'Asya' in p.pages[0].extract_text()
pdf.PdfDocument(out)[0].render(scale=1).to_pil().save('../resume.png')
