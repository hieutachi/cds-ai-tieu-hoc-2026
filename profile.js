/* Optional learner profile customization — preconfigured for Primary School Principals */
(() => {
  'use strict';
  const H = window.Hub;

  H.onboard = function (root) {
    const draft = {
      level: 'th',
      role: 'ht',
      readiness: 'basic',
      priority: 'smart',
      name: '',
      goal: '',
      ...(H.state.profile || {})
    };

    const steps = [
      {
        key: 'level',
        title: 'Bước 1/4: Chọn cấp học công tác',
        hint: 'Mặc định đang đặt là Tiểu học. Toàn bộ tình huống 8 buổi sẽ hiển thị ưu tiên cho cấp học bạn chọn.',
        label: 'Cấp học',
        choices: H.levels
      },
      {
        key: 'role',
        title: 'Bước 2/4: Chọn vai trò quản lý',
        hint: 'Mặc định đang đặt là Hiệu trưởng (97,4% học viên lớp). Bạn có thể đổi sang Phó Hiệu trưởng hoặc Tổ trưởng nếu cần.',
        label: 'Vai trò',
        choices: H.roles
      },
      {
        key: 'readiness',
        title: 'Bước 3/4: Tự đánh giá mức độ sẵn sàng số',
        hint: 'Phù hợp cho cả người dùng cơ bản và người dùng AI thường xuyên, tối ưu thao tác trên cả điện thoại lẫn laptop.',
        label: 'Mức độ hiện tại',
        choices: H.readiness
      },
      {
        key: 'priority',
        title: 'Bước 4/4: Chọn nhu cầu ưu tiên & ghi chú (tùy chọn)',
        hint: 'Không nhập thông tin cá nhân của học sinh. Dữ liệu chỉ lưu cục bộ trên máy của thầy/cô.',
        label: 'Nhu cầu ưu tiên hàng đầu',
        choices: H.priorities,
        extra: true
      }
    ];

    function renderStep(index, moveFocus) {
      const step = steps[index];
      const options = Object.entries(step.choices)
        .map(([k, v]) => `<option value="${k}"${draft[step.key] === k ? ' selected' : ''}>${H.esc(v)}</option>`)
        .join('');

      const extraFields = step.extra
        ? `<label class="stack"><span>Tên hiển thị hoặc tên trường (không bắt buộc)</span><input name="name" maxlength="200" value="${H.esc(draft.name)}" placeholder="Ví dụ: Cô Lan — HT Tiểu học"></label>
           <label class="stack"><span>Mục tiêu cụ thể sau khóa học (không bắt buộc)</span><textarea name="goal" rows="2" maxlength="1000" placeholder="Ví dụ: Hoàn thiện Quy chế Luật 91/2025, Form báo cáo 5 tổ khối và khung Đề án 2026–2030...">${H.esc(draft.goal)}</textarea></label>`
        : '';

      root.innerHTML = `
        <form class="panel stack">
          <p class="eyebrow">Cá nhân hóa hồ sơ · Bước ${index + 1}/4</p>
          <h1 tabindex="-1">${H.esc(step.title)}</h1>
          <p class="muted" id="onboard-hint">${H.esc(step.hint)}</p>
          <label class="stack">
            <span>${H.esc(step.label)}</span>
            <select name="${step.key}" aria-describedby="onboard-hint">${options}</select>
          </label>
          ${extraFields}
          <div class="actions">
            ${index > 0 ? '<button type="button" id="prev-step" class="ghost">← Quay lại</button>' : ''}
            <button type="submit" class="primary">${index === steps.length - 1 ? 'Lưu hồ sơ & về Bàn học Tiểu học' : 'Tiếp tục →'}</button>
            <button type="button" id="skip-onboard" class="ghost">Về Bàn học ngay</button>
          </div>
        </form>
      `;

      const form = root.querySelector('form');
      const saveCurrent = () => {
        draft[step.key] = form.querySelector(`select[name="${step.key}"]`).value;
        if (step.extra) {
          draft.name = form.querySelector('input[name="name"]').value.trim();
          draft.goal = form.querySelector('textarea[name="goal"]').value.trim();
        }
      };

      const prevBtn = root.querySelector('#prev-step');
      if (prevBtn) prevBtn.onclick = () => { saveCurrent(); renderStep(index - 1, true); };

      root.querySelector('#skip-onboard').onclick = () => {
        H.state.profile = { ...draft };
        H.save();
        location.hash = '#home';
      };

      form.onsubmit = event => {
        event.preventDefault();
        saveCurrent();
        if (index < steps.length - 1) return renderStep(index + 1, true);
        H.state.profile = { ...draft };
        H.save();
        location.hash = '#home';
      };

      if (moveFocus) root.querySelector('h1').focus();
    }

    renderStep(0, false);
  };
})();
