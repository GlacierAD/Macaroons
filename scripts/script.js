'use strict';

$(document).ready(function () {

    const orderButton = $('.order__button');
    const loader = $('.loader');
    const form = $('.form');
    const successMessage = $('.success__order');

    orderButton.on('click', function () {
        const fields = [
            { input: $('#form__product') },
            { input: $('#form__name') },
            { input: $('#form__phone') }
        ];

        let hasError = false;

        $('.form__invalid').hide();
        $('.input').css('border-color', '#821328');

        fields.forEach(({input}) => {
            if (!input.val()) {
                input.css('border-color', 'red');
                input.next().show();
                hasError = true;
            }
        });

        if (hasError) return;

        loader.css('display', 'flex');

        $.ajax({
            url: "https://testologia.ru/checkout",
            method: 'POST',
            data: {
                product: $('#form__product').val(),
                name: $('#form__name').val(),
                phone: $('#form__phone').val()
            }
        }).done(function (message) {
            loader.hide();

            if (message.success) {
                form.hide();
                successMessage.css('display', 'flex');

                setTimeout(function () {
                    successMessage.hide();
                    form.show();

                    fields.forEach(({input}) => {
                        input.val('');
                        input.css('border-color', '#821328');
                        input.next().hide();
                    });
                }, 5000);

            } else {
                alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ');
            }
        });
    });
});