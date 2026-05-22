# 🌤️ SkySync: Containerized Weather Web App using Docker & Docker Hub

SkySync is a complete, beginner-friendly DevOps mini-project that showcases the containerization of a modern, responsive, and visually stunning Weather Web Application using **Docker**, **Docker Compose**, and **Nginx**. 

This repository is optimized to be opened directly in **VS Code** and serves as an excellent starting point for learning how static frontend assets are bundled, served, and distributed inside lightweight containers.

---

## 🎨 Application Interface Preview

SkySync is designed with a **premium blue-themed glassmorphism card UI** featuring:
*   🌌 **Dynamic Background Blobs**: Soft-pulsing, floating decorative background gradient blobs.
*   🔮 **Glassmorphism Base**: Semi-transparent card backplates with real-time blur (`backdrop-filter`) and thin inset high-contrast borders.
*   📡 **Multi-State Transition**: Welcoming chips, loading skeleton screens, detailed results layouts, error states, and an interactive **API Key Setup** helper card.
*   ⚡ **Fluid Transitions**: Animated icons and scale-up hover feedback on all button interfaces.

---

## 🚀 Features

1.  **City Search**: Quick input lookup for any global city name.
2.  **Live Weather Querying**: Feeds real-time data directly from the **OpenWeather API**.
3.  **Detailed Dashboard Stats**: Displays temperature (°C), localized weather descriptions, relative humidity percentage (%), wind speeds (m/s), and dynamic condition-themed icons.
4.  **Instant Search Chips**: Quick-query chips for major hubs like **London**, **New York**, and **Tokyo**.
5.  **Visual Onboarding**: In-app guidance panels to help beginners obtain and set up their OpenWeather credentials.
6.  **Responsive Layout**: Optimized layout that adapts elegantly to mobile, tablet, and wide desktop screens.

---

## 🛠️ Technologies Used

*   **Frontend**: 
    *   `HTML5` - Semantic markup.
    *   `CSS3 (Vanilla)` - Modern custom properties, HSL color modeling, blur-filters, keyframe animations.
    *   `JavaScript (ES6)` - Async/Fetch API, DOM manipulation, status-code handler.
    *   `Lucide Icons` - SVG icons served via CDN.
*   **DevOps & Deployment**:
    *   `Docker` - Image building and application packaging.
    *   `Docker Compose` - Local container orchestration.
    *   `Nginx` - High-performance web server serving our static assets.
    *   `Docker Hub` - Global repository distribution.

---

## 📂 Project Structure

```text
weather-app/
│
├── index.html          # Main HTML structure with semantic components & SVGs
├── style.css           # Premium glassmorphic styling system & responsive rules
├── script.js           # Fetch controller, error handlers, and icon mappings
├── Dockerfile          # Nginx container packaging instructions
├── docker-compose.yml  # Local build specification (Exposed on Port 8090)
└── README.md           # Beginner-friendly documentation & architecture guide
```

---

## 🧠 Architectural Insights: How Things Work

### 🐳 1. How Docker Works in this Project
**Docker** packages the application and all its runtime environments (including Nginx) into a single standalone package called a **Docker Image**. 

```text
  [Local Workspace]                [Docker Build]               [Docker Container]
  index.html, style.css  ───>  Copied into Nginx Root  ───>   Nginx runs and serves 
  script.js, Dockerfile        Inside Nginx:Latest Image      App on Port 8090 (Host)
```

1.  **The Base Image (`FROM nginx:latest`)**: Instead of configuring a web server on your local machine, we use Nginx's official image which already has Nginx pre-configured to run.
2.  **The File Copy (`COPY . /usr/share/nginx/html`)**: Docker copies all local source files into the default folder Nginx uses to serve static websites (`/usr/share/nginx/html`).
3.  **Isolation**: The web app runs inside an isolated box (the Container). Changes to your host machine do not affect the environment inside the container.

---

### ⚙️ 2. How Docker Compose Works
**Docker Compose** is a tool for defining and running multi-container Docker applications. It uses a declarative YAML configuration file (`docker-compose.yml`) to orchestrate container lifecycles with single-word commands.

In this project, Docker Compose reads `docker-compose.yml` to:
1.  **Automate Container Builds**: Triggers the `Dockerfile` build context automatically without typing long docker arguments.
2.  **Configure Container Naming**: Names our running container `weather-app-container` for easy logs inspection.
3.  **Establish Port-Mapping (`8090:80`)**:
    *   **Port 80**: Nginx's default internal port inside the container.
    *   **Port 8090**: The port opened on your local host computer.
    *   When you navigate to `http://localhost:8090`, traffic is forwarded straight through to Nginx's port `80` inside the container!

---

## 🏃 Step-by-Step Setup & Execution

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [VS Code](https://code.visualstudio.com/)
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ensure it is running)

---

### 2. Configure Your API Key
1.  Sign up for a free account at [OpenWeatherMap Sign Up](https://home.openweathermap.org/users/sign_up).
2.  Log in and navigate to the **API Keys** section to copy your unique API Key.
3.  Open `script.js` in VS Code and locate **Line 7**:
    ```javascript
    const API_KEY = "YOUR_API_KEY";
    ```
4.  Replace `"YOUR_API_KEY"` with your copied key (e.g., `const API_KEY = "26dae333eeb614a1c3ed9048..."`). Save the file.

---

### 3. Running the Project with Docker Compose

Open the terminal inside VS Code (press `` Ctrl + ` `` or `` Cmd + ` ``) and execute:

#### A. Build and Start the Container
This command compiles the image from the Dockerfile and fires up the web container:
```bash
docker compose up --build
```
*(Note: If you are using an older Docker version, use `docker-compose up --build`)*

#### B. Access the Web App
Open your web browser and navigate to:
```text
http://localhost:8090
```
Search for any city (e.g., "Chicago", "Mumbai") and view the weather dashboard!

---

## 🛠️ DevOps Command Reference

Here are the critical commands you need for inspection, debugging, and cleanup during container lifecycle management:

| Command | Action |
| :--- | :--- |
| **`docker compose up --build`** | Builds the Dockerfile and starts the container in the foreground. |
| **`docker ps`** | Lists all actively running containers along with their container IDs and port configurations. |
| **`docker images`** | Displays all compiled or downloaded images cached locally. |
| **`docker compose down`** | Safely stops and removes the running containers, network interfaces, and cached volumes. |

---

## ☁️ Publishing to Docker Hub

Sharing your weather container globally allows anyone to download and run your app with a single command! Follow these instructions:

### 1. Log In to Docker Hub
Authenticate your local shell with your Docker Hub account credentials:
```bash
docker login
```
*Provide your Docker Hub username and password when prompted.*

### 2. Build & Tag the Image
Rebuild the container image specifically tagged with your Docker Hub username:
```bash
docker build -t yourusername/weather-app .
```
*(Make sure to replace `yourusername` with your actual Docker Hub username!)*

### 3. Push the Image to the Registry
Upload your compiled weather web app image to your public Docker Hub repository:
```bash
docker push yourusername/weather-app
```

### 4. Running Your Container Anywhere
Once pushed, anyone on any computer in the world with Docker installed can run your app by typing:
```bash
docker run -d -p 8090:80 yourusername/weather-app
```
*(They don't even need to download your source files! Docker handles it all.)*

---

## 🔧 Troubleshooting Tips

*   **Port 8090 is in Use**: If you receive a binding port conflict error, open `docker-compose.yml` and modify `"8090:80"` to another host port (e.g., `"9000:80"`), then run `docker compose up --build` again.
*   **Weather Card Displays "Connection Failed"**: Check if your computer has active internet access. Nginx serves the UI locally, but JavaScript still needs internet access to talk to OpenWeather's APIs.
*   **Changes in HTML/CSS/JS aren't reflecting**: If you edit your frontend files, Nginx might have cached them, or you need to re-run `docker compose up --build` to copy the fresh files into the image.
*   **"The paging file is too small for this operation to complete" (WSL2/Windows Memory Limit)**: This is a Windows virtual memory limit error. If your system runs out of swap space when Docker tries to compile resources using BuildKit, try these steps:
    1.  **Restart WSL** to free up system memory immediately. Run this command in a PowerShell terminal:
        ```bash
        wsl --shutdown
        ```
        Then restart Docker Desktop and run `docker compose up --build` again.
    2.  **Disable BuildKit (Fallback to Legacy Builder)**: If memory is still extremely low, tell Docker to use the lighter legacy build engine which bypasses buildx. Run this in PowerShell before building:
        ```powershell
        $env:DOCKER_BUILDKIT=0
        docker compose up --build
        ```
    3.  **Increase Windows Paging File Size**: Go to Windows Settings -> System -> About -> Advanced system settings -> Performance (Settings) -> Advanced -> Virtual Memory (Change). Uncheck auto-management, select your `C:` drive, select **System Managed Size** (or set custom paging space e.g. 8GB-16GB), click **Set**, click OK, and restart your PC.
