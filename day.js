((H) => {
  const jobs = [
    ['08:00','Xử lý công văn khẩn','Từ công văn của phường đến bản báo cáo Word.',[
      ['Đọc yêu cầu của phường','Công văn 88 yêu cầu báo cáo trước 16 giờ về bán trú tại hai cơ sở, tình trạng bếp và nhu cầu phòng học lớp 1.','Ai cần nhận báo cáo?', ['UBND phường','Tổ chuyên môn'],0,'Tổ chuyên môn có thể cung cấp số liệu, nhưng phường là nơi yêu cầu báo cáo.'],
      ['Kiểm tra bản nháp','Cơ sở 1 có 978 suất, cơ sở 2 có 470 suất. Bản nháp ghi: “Cả trường có 1.540 suất ăn trong ngày.”','Thầy cô sẽ giữ số nào?', ['1.540 suất','1.448 suất'],1,'1.540 là sĩ số toàn trường. Hãy cộng 978 và 470 để tính số suất.'],
      ['Nhận báo cáo Word mẫu','Bản dự thảo gửi UBND phường ghi 1.448 suất ăn. Mở Word, chọn Lưu dưới dạng để tạo bản riêng. Kiểm tra số liệu bếp, phòng học và các mục còn thiếu trước khi trình ký.','Tải báo cáo Word','./resources/module-3/mau/Bao-cao-01.docx']]],
    ['10:00','Kiểm tra suất ăn bán trú','Đọc bảng Excel và chọn cơ sở cần kiểm tra trước.',[
      ['So sánh hai cơ sở','Trích bảng Excel · Số lượt chênh lệch trong tuần<table><tr><th>Cơ sở 1</th><th>Cơ sở 2</th></tr><tr><td>2 lượt</td><td>14 lượt</td></tr></table>','Nên kiểm tra nơi nào trước?', ['Cơ sở 1','Cơ sở 2'],1,'Cơ sở 2 có 14 lượt chênh lệch, nhiều hơn cơ sở 1.'],
      ['Chọn cách xử lý','Hai cơ sở có tổng cộng 16 lượt chênh lệch trong tuần. Chưa có biên bản xác minh nguyên nhân.','Thầy cô giao việc gì?', ['Đối chiếu sổ báo ăn với phiếu giao nhận','Kết luận thất thoát 16 suất hôm nay'],0,'Số liệu tính theo tuần, không phải một ngày. Chênh lệch chưa chứng minh thất thoát.'],
      ['Giao việc cho tổ bán trú','Đề nghị tổ bán trú kiểm tra cơ sở 2 trước. Đối chiếu sổ báo ăn, phiếu giao nhận và danh sách nghỉ theo từng ngày. Báo cáo các chênh lệch chưa giải thích được.','Xem bảng hai cơ sở','#module-3/dashboard']]],
    ['14:00','Tạo Thư ký số của riêng mình','Chọn việc thường làm và nhận lời giao việc dùng lại được.',[
      ['Chọn việc cần hỗ trợ','Thầy cô muốn trợ lý giúp việc nào trước? Có thể quay lại để đổi lựa chọn.','Chọn một nhiệm vụ',['Soạn báo cáo','Kiểm tra bán trú','Góp ý sau dự giờ']],
      ['Đặt giới hạn cho trợ lý','Trợ lý đang soạn dự thảo nhưng còn thiếu số liệu.','Trợ lý nên làm gì?', ['Tự ước lượng và gửi ngay','Hỏi lại và chờ tôi duyệt'],1,'Trợ lý chỉ nên dùng số đã có nguồn và không gửi thay Hiệu trưởng.'],
      ['Dùng lời giao việc của thầy cô','Sao chép đoạn dưới, mở cuộc trò chuyện mới với công cụ AI được trường cho phép rồi dán và gửi. Chỉ thử với dữ liệu giả lập.','Sao chép lời giao việc']]]
  ];
  const roles = ['Soạn báo cáo theo công văn. Tách nơi nhận, hạn nộp và nội dung còn thiếu.', 'Kiểm tra bán trú. Tách số suất trong ngày và lượt chênh lệch trong tuần, đề xuất cách đối chiếu.', 'Góp ý sau dự giờ. Nêu minh chứng quan sát được và một điều chỉnh cho tiết sau.'];
  let role = 0;
  H.day = (root, match) => {
    root.className='workday';
    if(!match){
      root.innerHTML=`<div class="caption">Sổ tay Hiệu trưởng Tiểu học</div><h1>Một ngày làm việc cùng Thư ký số</h1>
        <p>Thầy cô mới làm quen? Hãy bắt đầu từ việc lúc 8 giờ.</p>
        <div class="agenda">${jobs.map(([time,title,goal],i)=>`<section><time>${time}</time><div><h2>${title}</h2>${goal}</div><a class="go" href="#viec/${i+1}/1" aria-label="Bắt đầu: ${title}">Bắt đầu →</a></section>`).join('')}</div>
        <details><summary>Kho tài liệu và thực hành nâng cao</summary><div class="shelf">${[['#huong-dan','8 bài cho người mới'],['#primary-lab','6 bài LAB Tiểu học'],['#module-3','Module 3 và NotebookLM'],['#module-3/dashboard','Bảng số liệu hai cơ sở'],['#module-3/builder','Xưởng tạo trợ lý'],['#demo-zip','6 bộ thực hành ZIP'],['#assistant','Trợ lý Hiệu trưởng'],['#catalog','Chương trình 8 buổi'],['#portfolio','Minh chứng'],['#profile','Hồ sơ học viên'],['./resources/module-3/mau/So-tay.pdf','Sổ tay PDF'],['./resources/index.html','Kho biểu mẫu'],['#kho','Bàn học đầy đủ']].map(([url,name])=>`<a href="${url}">${name}</a>`).join('')}</div></details>`;
      return;
    }
    const job=+match[1], step=+match[2];
    const [time,title,,steps]=jobs[job-1];
    const [head,body,action,options,correct,hint]=steps[step-1];
    const choice = job===3 && step===1;
    const prompt = `Bạn là Thư ký số toàn năng của Hiệu trưởng Tiểu học. ${roles[role]} Chỉ dùng nguồn tôi cung cấp. Thiếu dữ liệu thì hỏi lại. Trình nháp trong hội thoại, không tự ký hoặc gửi. Giữ nguyên bản gốc. Khi tôi duyệt, chỉ tạo một bản Word hoặc Excel cần thiết trong 03_KET_QUA. Nếu không thể tạo tệp, hãy nói rõ và trình nội dung để tôi sao chép.`;
    root.innerHTML=`<a href="#home">← Ba việc trong ngày</a><article><div class="caption">${time} · Bước ${step}/3</div><h1>${head}</h1><p>${body}</p>
      ${step<3?`<h2>${action}</h2>${options.map((o,k)=>`<button data-answer="${k}">${o}</button>`).join('')}<div role="status"></div>`:
      options?`<a class="go" href="${options}">${action} →</a>`:`<textarea readonly aria-label="Lời giao việc" rows="7">${prompt}</textarea><button class="go" id="take">${action}</button><div role="status"></div>`}
      </article><div class="trail">${step>1?`<a href="#viec/${job}/${step-1}">← Bước trước</a>`:''}${step===3?`<a href="${job===3?'#home':`#viec/${job+1}/1`}">${job===3?'Về trang chủ':'Việc tiếp theo →'}</a>`:'Tình huống giả lập'}</div>`;
    const status = root.querySelector('[role=status]');
    root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
      const k=Number(b.dataset.answer);
      if(choice) role=k;
      else if(k!==correct){status.textContent=hint+' Thầy cô chọn lại nhé.';return;}
      location.hash=`viec/${job}/${step+1}`;
    });
    const take=root.querySelector('#take');
    if(take) take.onclick=async()=>{
      try{await navigator.clipboard.writeText(prompt);status.textContent='Đã sao chép. Nhấn giữ ô trò chuyện và chọn Dán, hoặc bấm Ctrl + V.';}
      catch{root.querySelector('textarea').select();status.textContent='Nhấn giữ đoạn đã chọn → Sao chép, hoặc bấm Ctrl + C.';}
    };
  };
})(window.Hub);
