
const noticeList = document.getElementById("noticeList");

async function loadNotices() {
    try {
        const response = await fetch("/api/notices");

        if (!response.ok) {
            throw new Error("Unable to load notices.");
        }

        const notices = await response.json();

        noticeList.innerHTML = "";

        if (notices.length === 0) {
            noticeList.textContent = "No notices available.";
            return;
        }

        notices.forEach(function (notice) {
            const card = document.createElement("div");
            card.className = "notice-card";

            const dateBox = document.createElement("div");
            dateBox.className = "date";

            const date = new Date(notice.notice_date);

            const day = document.createElement("strong");
            day.textContent = date.getUTCDate();

            const month = document.createElement("span");
            month.textContent = date.toLocaleString("en", {
                month: "short",
                timeZone: "UTC"
            }).toUpperCase();

            dateBox.appendChild(day);
            dateBox.appendChild(month);

            const content = document.createElement("div");
            content.className = "notice-content";

            const title = document.createElement("h3");
            title.textContent = notice.title;

            const description = document.createElement("p");
            description.textContent = notice.description;

            const category = document.createElement("span");
            category.textContent = notice.category;

            content.appendChild(title);
            content.appendChild(description);
            content.appendChild(category);

            card.appendChild(dateBox);
            card.appendChild(content);

            noticeList.appendChild(card);
        });

    } catch (error) {
        noticeList.textContent = error.message;
        console.error(error);
    }
}

loadNotices();
