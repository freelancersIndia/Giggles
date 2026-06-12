const fs = require('fs');
const path = require('path');
const https = require('https');

const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

// Ensure directory exists
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

const imagesToDownload = [
  {
    url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&auto=format&fit=crop&q=80",
    filename: "dr_sarah_portrait.png"
  },
  {
    url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
    filename: "dr_sarah_avatar.png"
  },
  {
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    filename: "patient_reviewer.png"
  },
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80",
    filename: "guided_biofilm.png"
  },
  {
    url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
    filename: "precision_robotics.png"
  },
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=80",
    filename: "hero_office.png"
  },
  {
    url: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=1200&auto=format&fit=crop&q=80",
    filename: "hero_consultation.png"
  },
  {
    url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&auto=format&fit=crop&q=80",
    filename: "hero_scanning.png"
  },
  {
    url: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&auto=format&fit=crop&q=80",
    filename: "collage_lab.png"
  },
  {
    url: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=80",
    filename: "collage_lounge.png"
  },
  {
    url: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&auto=format&fit=crop&q=80",
    filename: "collage_instruments.png"
  },
  {
    url: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&auto=format&fit=crop&q=80",
    filename: "collage_surgery.png"
  },
  {
    url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&auto=format&fit=crop&q=80",
    filename: "before_teeth.png"
  },
  {
    url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80",
    filename: "after_teeth.png"
  },
  {
    url: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=800&auto=format&fit=crop&q=80",
    filename: "happy_smile.png"
  }
];

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
      }
    };
    https.get(url, options, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download image: Status Code ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  console.log("Starting Unsplash image downloads...");
  for (const img of imagesToDownload) {
    const dest = path.join(IMAGES_DIR, img.filename);
    console.log(`Downloading: ${img.filename}`);
    try {
      await downloadImage(img.url, dest);
      console.log(`Successfully saved: ${img.filename}`);
    } catch (err) {
      console.error(`Error downloading ${img.filename}:`, err.message);
    }
  }
  console.log("All image downloads completed!");
}

run();
