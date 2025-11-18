 // Matrix background animation
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const matrixBg = document.getElementById('matrix');
        matrixBg.appendChild(canvas);
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = "01010101010101010101010101010101";
        const charArray = chars.split("");
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = [];
        
        for(let i = 0; i < columns; i++) {
            drops[i] = 1;
        }
        
        function drawMatrix() {
            ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = "#00ff00";
            ctx.font = fontSize + "px monospace";
            
            for(let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                
                drops[i]++;
            }
        }
        
        setInterval(drawMatrix, 35);
        
        // Terminal typing effect
        document.addEventListener('DOMContentLoaded', function() {
            const commands = [
                "whoami",
                "cat skills.txt",
                "ls projects/",
                "contact --email"
            ];
            
            let commandIndex = 0;
            let charIndex = 0;
            const typingSpeed = 100;
            const deletingSpeed = 50;
            const pauseBetweenCommands = 1000;
            
            function typeCommand() {
                if (charIndex < commands[commandIndex].length) {
                    document.querySelector('.command').textContent += commands[commandIndex].charAt(charIndex);
                    charIndex++;
                    setTimeout(typeCommand, typingSpeed);
                } else {
                    setTimeout(deleteCommand, pauseBetweenCommands);
                }
            }
            
            function deleteCommand() {
                if (charIndex > 0) {
                    document.querySelector('.command').textContent = commands[commandIndex].substring(0, charIndex - 1);
                    charIndex--;
                    setTimeout(deleteCommand, deletingSpeed);
                } else {
                    commandIndex = (commandIndex + 1) % commands.length;
                    setTimeout(typeCommand, typingSpeed);
                }
            }
            
            // Start the typing effect
            setTimeout(typeCommand, 1000);
        });
        
        // Update canvas size on window resize
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });