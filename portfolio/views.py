from django.shortcuts import render, redirect
from django.contrib import messages
from django.http import JsonResponse
from .forms import ContactForm


def home(request):
    context = {
        'page': 'home',
        'skills': [
            {'name': 'Python', 'level': 75, 'icon': '🐍'},
            {'name': 'Django', 'level': 65, 'icon': '🌐'},
            {'name': 'HTML/CSS', 'level': 80, 'icon': '🎨'},
            {'name': 'JavaScript', 'level': 60, 'icon': '⚡'},
            {'name': 'SQL', 'level': 55, 'icon': '🗄️'},
            {'name': 'Git', 'level': 70, 'icon': '📁'},
        ],
        'certifications': [
            {
                'title': 'Python Skill Up',
                'issuer': 'GeeksforGeeks',
                'year': '2024',
                'desc': 'Completed Python fundamentals and hands-on coding exercises.',
                'badge': 'COMPLETED',
            },
            {
                'title': 'Python Fundamentals',
                'issuer': 'Online Course',
                'year': '2024',
                'desc': 'Core Python programming concepts, data structures, and OOP.',
                'badge': 'CERTIFIED',
            },
            {
                'title': 'Django Basics & Web Development',
                'issuer': 'Self-paced Tutorial',
                'year': '2024',
                'desc': 'Django framework, MVC architecture, and web development fundamentals.',
                'badge': 'COMPLETED',
            },
        ],
        'hobbies': [
            {'name': 'Drawing', 'icon': '✏️', 'desc': 'Sketching characters and landscapes'},
            {'name': 'Painting', 'icon': '🎨', 'desc': 'Watercolor and acrylic painting'},
            {'name': 'Singing', 'icon': '🎵', 'desc': 'OPM and pop music enthusiast'},
            {'name': 'Dancing', 'icon': '💃', 'desc': 'Contemporary and street dance'},
        ],
    }
    return render(request, 'portfolio/index.html', context)


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'success': True, 'message': 'Message sent successfully!'})
            messages.success(request, 'Your message has been sent! I will get back to you soon.')
            return redirect('home')
        else:
            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'success': False, 'errors': form.errors})
    else:
        form = ContactForm()

    return render(request, 'portfolio/index.html', {'form': form, 'page': 'contact'})
