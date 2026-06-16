const path = require('path');
const fs = require('fs');
const EventEmitter = require('events');


// ==========================================
// Q1: Write a function that logs the current file path and directory.
function logCurrentPaths() {
    console.log({
        File: __filename, // بتجيب مسار الملف الحالي بالكامل
        Dir: __dirname    // بتجيب مسار الفولدر الحالي بالكامل
    });
}

// تشغيل الفانكشن الأولى للـ Test
console.log("q1");
logCurrentPaths();


// ==========================================
// Q2: Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
    return path.basename(filePath); // بتستخرج اسم الملف من المسار بالكامل
}

console.log("\n Q2");
const samplePath = '/user/files/report.pdf';
console.log("Input:", samplePath);
console.log("Output:", getFileName(samplePath));


// ==========================================
// Q3: Write a function that builds a path from an object
function buildPathFromObject(pathObj) {
    return path.format(pathObj); // بتجمع الـ Object وتحوله لمسار نصي كامل
}

// 
console.log("\nQ3");
const sampleObject = { dir: "/folder", name: "app", ext: ".js" };
console.log("Input Object:", sampleObject);
console.log("Output Path:", buildPathFromObject(sampleObject));

////
/////////4
function getExtension(filePath) {
    return path.extname(filePath);
}

// Example:
console.log(getExtension("/docs/readme.md")); 

////////////////5
function parsePath(filePath) {
    const parsed = path.parse(filePath);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}

// Example:
 console.log(parsePath("/home/app/main.js")); 

////////6
function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

 console.log(isAbsolutePath("/home/user/file.txt")); 

 /////////////7

function joinSegments(...segments) {
    return path.join(...segments);
}

// Example:
 console.log(joinSegments("src", "components", "App.js")); 

 ///////////////////////q9


function resolveToAbsolute(relativePath) {
    return path.resolve(relativePath);
}

// Example:
 console.log(resolveToAbsolute("./index.js")); 


 /////////10
 

const emitter = new EventEmitter();

// Listen for "start" event
emitter.on('start', () => {
    console.log("Welcome event triggered!");
});

// Example Trigger:
 emitter.emit('start');

 ////////////////////11

function createFolderSync(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }
        return "Success";
    } catch (err) {
        return "Error: " + err.message;
    }
}

// ---- كود التشغيل التجريبي ----
const folderName = './my-new-folder';

// استدعاء الدالة وطباعة ما ترجعه (ستطبع Success)
const result = createFolderSync(folderName);
console.log(result);

/////////////////////////12


// 1. تجهيز المستمع للحدث
emitter.on('start', () => {
    console.log("Welcome event triggered!");
});

emitter.emit('start');

//////////////////////13
//  EventEmitter = require('events');
const loginEmitter = new EventEmitter();

loginEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});

 loginEmitter.emit('login', 'Baraa'); 

 ///////////////////////////////14


function readFileSyncAndLog(filePath) {
    try {
        // قراءة الملف مباشرة اعتماداً على وجوده
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`the file content => "${content}"`);
    } catch (err) {
        console.error("خطأ: تأكدي من اسم الملف ومكانه!", err.message);
    }
}

// تشغيل الدالة
readFileSyncAndLog("./notes.txt");
/////////////////////////////////15
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, 'utf8', (err) => {
        if (err) {
            console.error("Error writing to file:", err.message);
            return;
        }
        
    });
}


 writeFileAsync("./async.txt", "Async save baraa");






////////////////////////////16
function checkExists(dirPath) {
    return fs.existsSync(dirPath);
}

// Example:
 console.log(checkExists("./notes.txt")); 

 /////////////////////////17

 const os = require('os');

function getOSDetails() {
    return {
        Platform: os.platform(), 
        Arch: os.arch()          
    };
}


 console.log(getOSDetails()); 
