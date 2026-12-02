---
title: "Raylı Mini Masa Spotu"
subtitle: "15×15 kablo kanalı, bakır bant ve 3D baskı ile kablosuz kayar masa aydınlatması"
date: 2026-12-02
tags: ["3d-baski", "diy", "proje", "aydinlatma", "elektronik"]
category: "Kendin Yap"
description: "15×15 kablo kanalı kapağı, bakır bant, 12V mercekli modül LED ve 3D baskı parçalarla tasarlanan mini raylı masa spotu yapım rehberi ve STL dosyaları."
---

<!-- Video yayına alındığında aşağıdaki yorum satırlarını kaldırıp VIDEO_ID kısmını güncelleyebilirsiniz:
<div align="center">
  <iframe 
    width="315" 
    height="560" 
    src="https://www.youtube.com/embed/VIDEO_ID" 
    title="YouTube Shorts" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    allowfullscreen>
  </iframe>
</div>
-->

Merhabalar. Evde alanı verimli kullanabilmek için raflı bir çalışma masası tasarlamıştım. Masadan oldukça memnunum ama çalışırken odaklanabilmek için standart bir masa lambasından daha kontrollü bir aydınlatmaya ihtiyacım vardı. Ben de mağazalarda kullanılan raylı spotlardan ilham alıp bunların minyatür bir versiyonunu tasarlamaya karar verdim.

Bu sayede spotlar ray boyunca serbestçe kayabiliyor, kablo sarkıntısı olmadan istenen sayıda takılabiliyor ve açısı çevrilerek tam ihtiyaç duyulan nokta aydınlatılabiliyor.

> **Not:** Videoda da bahsettiğim gibi parçaları PLA filament ile bastım ve LED'in alüminyum kartını küçülttüm. Şu ana kadar ısınmayla ilgili bir sorun çıkmadı; bir gün bozulursa videonun altına yorum olarak mutlaka güncelleyeceğim. 🙂

Hadi bu mini raylı spotun yapımına geçelim.

---

## 1. Kullanılan Malzemeler

Bu projeyi yapabilmek için temin etmeniz gereken temel malzemeler şunlar:

* **15×15 mm Kablo Kanalı:** Ray görevi için yalnızca kanalın kapağını kullanıyoruz.
* **12V Mercekli Modül LED:** Mercekli yapısı sayesinde ışığı dağınık yerine kontrollü şekilde çalışma alanına odaklıyor.
* **İletken Bakır Bant (Bakır Şerit):** Hem ray içine hem de spotların temas noktalarına çekilerek kablolardan kurtulmamızı sağlıyor.
* **12V Güç Kaynağı (Adaptör) ve Bağlantı Kablosu:** Ray üzerindeki bakır şeritleri beslemek için.
* **3D Yazıcı ve PLA Filament:** Tüm spot gövdesi ve ray sonlandırma parçaları için.

---

## 2. 3D Baskı Dosyaları

Sırada 3D baskı işi var. Aşağıdaki `.zip` arşivinde projeye ait tüm **STL** dosyaları baskıya hazır şekilde yer alıyor.

👉 [**Raylı Masa Spotu 3D Baskı Dosyalarını İndir**](/dosyalar/Rayli-Masa-Spotu.zip)

### Arşiv İçeriği
| Dosya Adı | Açıklama |
| :--- | :--- |
| `topluGövde.stl` | Ray üzerine oturan ve yön verilebilen ana gövde parçası |
| `topdeliği.stl` | Spotun hareketli mafsal / üst bağlantı parçası |
| `mercekMuhafaza.stl` | Mercekli modül LED'i tutan ön muhafaza |
| `Yüzük.stl` | Parçaları bir arada tutan yivli / çizgili sıkma yüzüğü |
| `kanalson.stl` | 15×15 kablo kanalı kapağı için ray sonlandırma kapağı |

---

## 3. LED Modifikasyonu ve Bakır Bant Sistemi

Sistemin en kritik kısmı, spotlar rayda hareket ederken kabloların ortalıkta sallanmasını önlemek. Bunun için kablo kanalının iki kenarına birbirinden tamamen bağımsız iki **bakır bant** şeridi çekiyoruz (biri `+12V`, diğeri `GND`). Aynı temas şeritlerini spotun rayla buluşan kısımlarına da eklediğimizde spotu raya taktığınız anda enerji doğrudan aktarılıyor.

Kullandığım mercekli modül LED'ler normalde soğutmayı artırmak için biraz geniş bir alüminyum karta sahip ve direnç dışa yakın konumlandırılmış. Tasarladığım minik spot gövdesine sığdırabilmek için alüminyum kartı biraz küçültüp minik direnci iç tarafa taşıdım.

> ⚠️ **Önemli Uyarı:** Kullandığım LED'ler **12V** ile çalıştığı için çıplak bakır şeritlerde hayati bir tehlike bulunmuyor. Ancak bundan ilham alıp **220V şebeke elektriğini** açık şeritlere vermeyi aklınızdan bile geçirmeyin!

### Sistem Özeti
| Bileşen | Detay |
| :--- | :--- |
| Ray Profili | 15×15 mm kablo kanalı kapağı |
| Aydınlatma | 12V mercekli modül LED |
| Enerji Aktarımı | Çift hatlı bağımsız bakır bant (`+12V` / `GND`) |
| Baskı Malzemesi | PLA filament |

---

## 4. Montaj ve Kurulum Adımları

**1. 3D Parçaları Basın ve Birleştirin**
Arşivdeki STL dosyalarını (istediğiniz spot adedince) PLA ile basın. Küçültüp hazırladığınız mercekli LED modülünü muhafazaya yerleştirin ve temas noktalarına bakır bantları ekleyin.

**2. Kablo Kanalına Bakır Şeritleri Çekin**
15×15 mm kablo kanalı kapağının iki tarafına, birbirine kesinlikle temas etmeyecek şekilde iki ayrı bakır şerit yapıştırın. Şeritlerin bir ucundan 12V adaptörün `+` ve `-` hatlarını lehimleyin veya bağlayın.

**3. Rayı Raf Altına Sabitleyin**
Bakır bantlarla hazırladığınız rayı masanızın raf altına sabitleyin ve güç kablosunu rafın görünmeyen kısmından geçirin. Uç kısımlara `kanalson.stl` kapaklarını takın.

**4. Spotları Takın ve Yönlendirin**
Artık spotları rayın üzerine istediğiniz sayıda takabilir, çalışma alanınıza göre sağa sola kaydırabilir ve başlıklarını çevirerek tam istediğiniz yeri aydınlatabilirsiniz.

Kolay gelsin, yarın görüşelim! 🖐️
